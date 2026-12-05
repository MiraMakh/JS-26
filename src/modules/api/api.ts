export const fetchData = async (
  id: number
): Promise<{ id: number; name: string }> => {
  // სიმულირებული API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, name: `Item ${id}` });
    }, 100);
  });
};
