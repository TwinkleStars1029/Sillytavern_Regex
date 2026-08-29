import { worldInfoInterfacePanels, type WorldInfoInterfacePanel } from "../../content/sillytavern/world-info-interface-guide.ts";

export function getWorldInfoInterfacePanel(id: string): WorldInfoInterfacePanel | null {
  return worldInfoInterfacePanels.find((panel) => panel.id === id.trim()) ?? null;
}

export function parseWorldInfoInterfacePanel(source: string): WorldInfoInterfacePanel | null {
  const id = source.trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) return null;
  return getWorldInfoInterfacePanel(id);
}
