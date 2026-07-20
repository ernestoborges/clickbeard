export const formatDateTime = (value: string) => {
  const isoParts = value.match(/^(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2})/);

  const date = isoParts
    ? new Date(
        Date.UTC(
          Number(isoParts[1]),
          Number(isoParts[2]) - 1,
          Number(isoParts[3]),
          Number(isoParts[4]),
          Number(isoParts[5]),
        ),
      )
    : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(date);
};
