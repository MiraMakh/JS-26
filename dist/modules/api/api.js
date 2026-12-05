export const fetchData = async (id) => {
    // სიმულირებული API call
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id, name: `Item ${id}` });
        }, 100);
    });
};
