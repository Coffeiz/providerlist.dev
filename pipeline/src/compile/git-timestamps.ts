import { execFileSync } from 'node:child_process';

/** Read the latest commit timestamp for each source file in one Git traversal. */
export function gitFileTimestamps(repoRoot: string): Map<string, string> {
  try {
    const output = execFileSync(
      'git',
      [
        '-c',
        'core.quotePath=false',
        'log',
        '--format=@@%cI',
        '--name-only',
        '--',
        'data/providers',
        'data/models',
      ],
      {
        cwd: repoRoot,
        maxBuffer: 32 * 1024 * 1024,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      },
    );
    const timestamps = new Map<string, string>();
    let current = '';
    for (const line of output.split(/\r?\n/)) {
      if (line.startsWith('@@')) {
        current = line.slice(2);
        continue;
      }
      if (line && current && !timestamps.has(line)) timestamps.set(line, current);
    }
    return timestamps;
  } catch {
    // Temporary fixture builds have no Git history; generatedAt keeps them deterministic.
    return new Map();
  }
}
