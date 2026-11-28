const BASE_URL = 'https://webinars.webdev.education-services.ru/sp7-api';

export function initData() {
    let sellers;
    let customers;
    let lastResult;
    let lastQuery;

    const makeIndex = (items) => Array.isArray(items)
        ? items.reduce((index, item) => {
            index[item.id] = `${item.first_name} ${item.last_name}`;
            return index;
        }, {})
        : items;

    const mapRecords = (data) => data.map(item => ({
        id: item.receipt_id,
        date: item.date,
        seller: sellers[item.seller_id],
        customer: customers[item.customer_id],
        total: item.total_amount
    }));

    const getIndexes = async () => {
        if (!sellers || !customers) {
            const [sellerItems, customerItems] = await Promise.all([
                fetch(`${BASE_URL}/sellers`).then(res => res.json()),
                fetch(`${BASE_URL}/customers`).then(res => res.json())
            ]);
            sellers = makeIndex(sellerItems);
            customers = makeIndex(customerItems);
        }

        return { sellers, customers };
    };

    const getRecords = async (query, isUpdated = false) => {
        const nextQuery = new URLSearchParams(query).toString();

        if (lastQuery === nextQuery && !isUpdated) {
            return lastResult;
        }
        await getIndexes();

        const response = await fetch(`${BASE_URL}/records?${nextQuery}`);
        if (!response.ok) {
            throw new Error(`Request failed: ${response.status} ${response.statusText}`);
        }
        const records = await response.json();

        lastQuery = nextQuery;
        lastResult = {
            total: records.total,
            items: mapRecords(records.items)
        };

        return lastResult;
    };

    return {
        getIndexes,
        getRecords
    };
}