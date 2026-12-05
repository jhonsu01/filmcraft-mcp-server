import { describe, expect, it } from 'vitest';
import { resolveInstall } from '../../src/config.js';

describe('install detection (Windows folders and FILMCRAFT_DIR)', () => {
  const win = (cli: string, env: NodeJS.ProcessEnv = { ProgramFiles: 'C:\\Program Files' }) => resolveInstall(env, (p) => p === cli, 'win32', 'C:\\Users\\u');
  it('finds filmcraft-cli in Program Files and in the ArtCraft Launcher folder', () => {
    expect(win('C:\\Program Files\\FilmCraft\\filmcraft-cli.exe').cli).toBe('C:\\Program Files\\FilmCraft\\filmcraft-cli.exe');
    expect(win('C:\\Program Files\\ArtCraft\\FilmCraft\\filmcraft-cli.exe').cli).toBe('C:\\Program Files\\ArtCraft\\FilmCraft\\filmcraft-cli.exe');
  });
  it('takes FILMCRAFT_DIR naming a folder called like the app', () => {
    const cli = 'D:\\Tools\\FilmCraft\\filmcraft-cli.exe';
    expect(win(cli, { FILMCRAFT_DIR: 'D:\\Tools\\FilmCraft' }).cli).toBe(cli);
  });
  it('still takes FILMCRAFT_DIR naming the executable itself', () => {
    const cli = 'D:\\Tools\\FilmCraft\\filmcraft-cli.exe';
    expect(win(cli, { FILMCRAFT_DIR: cli }).cli).toBe(cli);
    const mac = resolveInstall({ FILMCRAFT_DIR: '/Applications/FilmCraft.app' }, (p) => p === '/Applications/FilmCraft.app/Contents/MacOS/filmcraft-cli', 'darwin', '/Users/u');
    expect(mac.cli).toBe('/Applications/FilmCraft.app/Contents/MacOS/filmcraft-cli');
  });
});
