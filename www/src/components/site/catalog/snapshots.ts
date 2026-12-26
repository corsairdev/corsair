// Public catalogs captured on 2026-12-21 for the local reconstruction.
import 'server-only';
import { parseBuiltWith } from '@/lib/built-with';
import { parseGatewayContent } from '@/lib/gateway-content';
import projects from './community-projects.json';
import gateway from './gateway-content.json';

export const gatewayContent = parseGatewayContent(gateway);
export const communityProjects = parseBuiltWith(projects);
