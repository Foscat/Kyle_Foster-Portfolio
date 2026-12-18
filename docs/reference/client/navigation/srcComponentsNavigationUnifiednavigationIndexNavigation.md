# srcComponentsNavigationUnifiednavigationIndexNavigation

- Source: `src/components/navigation/UnifiedNavigation/index.jsx`

# srcComponentsNavigationUnifiednavigationIndexNavigation

## components/navigation/UnifiedNavigation

Unified page navigation with one viewport-wide sticky surface,
responsive primary navigation, and optional route-section navigation.

### isRouteActive()

Keep legacy case studies discoverable without letting them dominate the
primary information architecture.

**Parameters**

- `activePage` (`string`) - Current route pathname.
- `item` (`object`) - Navigation destination and optional grouped routes.

**Returns**

- `boolean` - Whether the destination represents the current route.

### renderLinks()

Compose consistent native links for keyboard and modified-click navigation.

**Parameters**

- `dismiss` (`boolean`, default: `false`) - Whether selection should close the drawer.

**Returns**

- `Array<React.ReactNode>` - Navigation links.
