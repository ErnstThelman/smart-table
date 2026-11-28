export function initSearching(searchField) {
    let lastSearch;

    return (query, state) => {
        const search = state[searchField];
        if (lastSearch !== undefined && lastSearch !== search) {
            state.page = 1;
        }
        lastSearch = search;

        return search ? Object.assign({}, query, {search}) : query;
    };
}
