import {
  siBootstrap,
  siC,
  siCplusplus,
  siCss,
  siDocker,
  siExpress,
  siFlask,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siLaravel,
  siLangchain,
  siMediapipe,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siOpencv,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siSqlite,
  siTailwindcss,
  siTypescript,
} from 'simple-icons';

type SimpleIcon = { path: string; hex: string };
type PathIcon = { path: string; color: string };
type MonoIcon = { monogram: string; color: string };
type IconDef = PathIcon | MonoIcon;

const brand = (icon: SimpleIcon): PathIcon => ({ path: icon.path, color: `#${icon.hex}` });

// simple-icons has no entry for the VS Code mark, so it uses a hand-drawn path.
const VSCODE_PATH =
  'M23.15 2.587 18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a1 1 0 0 0-1.276.057L.327 7.261a1 1 0 0 0 0 1.478L3.899 12 .326 15.26a1 1 0 0 0 0 1.479l1.324 1.004a1 1 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z';

const ICONS: Record<string, IconDef> = {
  // Java's own mark is not in simple-icons; OpenJDK mark in Java's brand orange.
  Java: { path: siOpenjdk.path, color: '#e76f00' },
  Python: brand(siPython),
  JavaScript: brand(siJavascript),
  C: brand(siC),
  'C++': brand(siCplusplus),
  'React.js': brand(siReact),
  'Next.js': brand(siNextdotjs),
  TypeScript: brand(siTypescript),
  HTML: brand(siHtml5),
  CSS: brand(siCss),
  'Tailwind CSS': brand(siTailwindcss),
  Bootstrap: brand(siBootstrap),
  'Node.js': brand(siNodedotjs),
  Express: brand(siExpress),
  'REST API': { monogram: 'API', color: '#143a2c' },
  PHP: brand(siPhp),
  Flask: brand(siFlask),
  Git: brand(siGit),
  GitHub: brand(siGithub),
  'VS Code': { path: VSCODE_PATH, color: '#007acc' },
  Docker: brand(siDocker),
  NumPy: brand(siNumpy),
  Laravel: brand(siLaravel),
  LangChain: brand(siLangchain),
  OpenAI: { monogram: 'AI', color: '#10a37f' },
  'Google Gemini': brand(siGooglegemini),
  MediaPipe: brand(siMediapipe),
  OpenCV: brand(siOpencv),
  MySQL: brand(siMysql),
  PostgreSQL: brand(siPostgresql),
  SQLite: brand(siSqlite),
  MongoDB: brand(siMongodb),
};

export default function TechIcon({ name }: { name: string }) {
  const def = ICONS[name];
  if (!def) return null;

  if ('monogram' in def) {
    return (
      <span
        className="accordion-gallery__tag-logo--mono"
        aria-hidden="true"
        style={{ color: def.color }}
      >
        {def.monogram}
      </span>
    );
  }

  return (
    <svg
      className="accordion-gallery__tag-logo"
      viewBox="0 0 24 24"
      role="img"
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
      style={{ color: def.color }}
    >
      <path d={def.path} />
    </svg>
  );
}
