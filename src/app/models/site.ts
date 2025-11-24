export interface Site {
  id: number;
  name: string;
  domain: string;
  url: string;
  enabled: boolean;
  description?: string;
  status: 'online' | 'offline' | 'maintenance';
  lastDeploy?: string;
  serverIp?: string;
  projectPath?: string;
}
