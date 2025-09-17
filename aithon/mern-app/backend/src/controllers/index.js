class IndexController {
    async getItems(req, res) {
        // Logic to get items
        res.send("Get items");
    }

    async createItem(req, res) {
        // Logic to create an item
        res.send("Create item");
    }

    async updateItem(req, res) {
        // Logic to update an item
        res.send("Update item");
    }

    async deleteItem(req, res) {
        // Logic to delete an item
        res.send("Delete item");
    }
}

export default IndexController;