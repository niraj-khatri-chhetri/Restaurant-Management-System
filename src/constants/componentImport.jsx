import React from 'react';

export const tableOrders = {
  Table: React.lazy(() => import('../App/Table/Admin/index.tsx')),
  ViewTables: React.lazy(() => import('../App/Table/Admin/ViewTables.tsx')),
  DigitalMenu: React.lazy(() => import('../App/Table/User/index.tsx')),
};
