import 'server-only';
import { cache } from 'react';
import { catalogRates } from './hub-rates';

export const loadRates = cache(() => catalogRates());
