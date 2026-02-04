import { Card, Title, Stack } from '@mantine/core';

interface SectionWrapperProps {
  title: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const SectionWrapper = ({ title, children, style }: SectionWrapperProps) => (
  <Card
    shadow="sm"
    padding="md"
    radius="md"
    withBorder
    style={style}
  >
    <Title order={4} mb="sm">{title}</Title>
    <Stack>{children}</Stack>
  </Card>
);
