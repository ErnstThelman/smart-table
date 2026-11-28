export function initFiltering(elements) {
    let lastFilter;

    const updateIndexes = (elements, indexes) => {
        Object.keys(indexes).forEach(elementName => {
            elements[elementName].append(...Object.values(indexes[elementName]).map(name => {
                const el = document.createElement('option');
                el.textContent = name;
                el.value = name;
                return el;
            }));
        });
    };

    const applyFiltering = (query, state, action) => {
        if (action && action.name === 'clear') {
            const field = action.dataset.field;
            const input = action.parentElement.querySelector('input');
            if (input) input.value = '';
            state[field] = '';
        }

        const filter = {};
        Object.keys(elements).forEach(key => {
            const element = elements[key];
            if (element && ['INPUT', 'SELECT'].includes(element.tagName) && element.value) {
                if (element.name !== 'date' || /^\d{4}-\d{2}-\d{2}$/.test(element.value)) {
                    filter[`filter[${element.name}]`] = element.value;
                }
            }
        });

        const nextFilter = JSON.stringify(filter);
        if (lastFilter !== undefined && lastFilter !== nextFilter) {
            state.page = 1;
        }
        lastFilter = nextFilter;

        return Object.keys(filter).length ? Object.assign({}, query, filter) : query;
    };

    return {
        updateIndexes,
        applyFiltering
    };
}
