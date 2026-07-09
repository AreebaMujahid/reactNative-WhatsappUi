export const formatCallDate = (isoTimestamp: string): string => {
  const date = new Date(isoTimestamp);

  return date.toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: '2-digit',
  });
};
