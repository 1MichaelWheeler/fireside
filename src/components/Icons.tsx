type IconProps = { id?: string; className?: string };

const paths: Record<string, string> = {
  faith: "M12 4.5v15M7 7.5h10a2 2 0 0 1 2 2V19H7a2 2 0 0 0-2 2V7.5a2 2 0 0 1 2-2z",
  money: "M12 6v12M9 8.5c0-1.2 1.3-2 3-2s3 .8 3 2-1.2 1.8-3 2.2-3 1-3 2.3 1.3 2 3 2 3-.8 3-2",
  character: "M12 3.5 5 6.5v5.2c0 3.6 2.6 6.4 7 8.3 4.4-1.9 7-4.7 7-8.3V6.5L12 3.5z",
  emotions: "M12 19s-6.2-3.8-6.2-8A3.6 3.6 0 0 1 12 8.2 3.6 3.6 0 0 1 18.2 11c0 4.2-6.2 8-6.2 8z",
  skills: "M4 10.5 12 5l8 5.5V20H4v-9.5zM9.5 20v-5h5v5",
  digital: "M4 6.5h16v9.5H4zM9 19.5h6M12 16v3.5",
  health: "M12 20c4-2.4 6.5-5.4 6.5-8.7C18.5 8 16.2 6 13.8 6c-1.2 0-2.2.6-2.8 1.6C10.4 6.6 9.4 6 8.2 6 5.8 6 3.5 8 3.5 11.3 3.5 14.6 8 17.6 12 20z",
  citizenship: "M8 18.5v-4.2L12 12l4 2.3v4.2M6 18.5h12M12 12V7.2M10.2 8.4h3.6",
  career: "M4.5 8.5h15v10h-15zM9 8.5V7a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 7v1.5M4.5 13h15",
};

export function CategoryIcon({ id = "faith", className }: IconProps) {
  return (
    <svg className={className ?? "icon"} viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[id] ?? paths.faith} />
    </svg>
  );
}

export function Flame({ className }: { className?: string }) {
  return (
    <svg className={className ?? "flame"} viewBox="0 0 32 32" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.4 3.2c.5 4.2-2.2 6.4-2.2 10.4 0 2.2 1.6 3.4 1.7 3.4s1.5-1.1 1.5-3.2C20.6 9.2 16.8 6.6 16.4 3.2z"
      />
      <path
        fill="#e7a15a"
        d="M16.1 14.2c3 2.2 6.6 4.8 6.6 9.1a6.7 6.7 0 0 1-13.4-.2c0-3.6 2.8-5.8 4.8-7.6.7 1 1.5 1.6 2.2 1.6.3 0 .4-.8-.2-2.9z"
      />
    </svg>
  );
}
