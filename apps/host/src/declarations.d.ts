// Ambient declarations for Module Federation remotes.
// In production use @module-federation/enhanced dts plugin to auto-generate these.

interface WidgetProps {
  onNavigate: () => void;
}

declare module 'remote1/Widget'  { const C: import('react').ComponentType<WidgetProps>; export default C; }
declare module 'remote2/Widget'  { const C: import('react').ComponentType<WidgetProps>; export default C; }
declare module 'remote3/Widget'  { const C: import('react').ComponentType<WidgetProps>; export default C; }
declare module 'remote4/Widget'  { const C: import('react').ComponentType<WidgetProps>; export default C; }
declare module 'remote5/Widget'  { const C: import('react').ComponentType<WidgetProps>; export default C; }
declare module 'remote6/Widget'  { const C: import('react').ComponentType<WidgetProps>; export default C; }
declare module 'remote7/Widget'  { const C: import('react').ComponentType<WidgetProps>; export default C; }
declare module 'remote8/Widget'  { const C: import('react').ComponentType<WidgetProps>; export default C; }
declare module 'remote9/Widget'  { const C: import('react').ComponentType<WidgetProps>; export default C; }
declare module 'remote10/Widget' { const C: import('react').ComponentType<WidgetProps>; export default C; }

declare module 'remote1/Page'  { const C: import('react').ComponentType; export default C; }
declare module 'remote2/Page'  { const C: import('react').ComponentType; export default C; }
declare module 'remote3/Page'  { const C: import('react').ComponentType; export default C; }
declare module 'remote4/Page'  { const C: import('react').ComponentType; export default C; }
declare module 'remote5/Page'  { const C: import('react').ComponentType; export default C; }
declare module 'remote6/Page'  { const C: import('react').ComponentType; export default C; }
declare module 'remote7/Page'  { const C: import('react').ComponentType; export default C; }
declare module 'remote8/Page'  { const C: import('react').ComponentType; export default C; }
declare module 'remote9/Page'  { const C: import('react').ComponentType; export default C; }
declare module 'remote10/Page' { const C: import('react').ComponentType; export default C; }
