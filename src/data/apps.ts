export type AppInfo = {
  description: string;
  downloadUrl: string;
};

export const macApps: AppInfo[] = [
  {
    description:
      "Automatically saves everything you copy into a clipboard history. Save time by managing your clipboard in one convenient place and quickly copy saved items back with a single click.",
    downloadUrl:
      "https://copifyv.com/download/CopifyV.dmg",
  },
];

export const windowsApps: AppInfo[] = [
  {
    description:
      "Every copied text is automatically saved to your clipboard history, allowing you to view, organize, and reuse multiple items whenever you need them. ",
    downloadUrl: "https://copifyv.com/download/Copify%20Tray%201.0.0.exe",
  },
];
