import React from 'react';

interface CollapsibleSectionProps {
  children: React.ReactNode;
}

export default function CollapsibleSection({ children }: CollapsibleSectionProps) {
  return <>{children}</>;
}
