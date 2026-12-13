export class InventoryPage{

    constructor(page){
        this.page=page;
        this.itemNames=page.locator('.inventory_item_name');
        this.sortdropdown=page.locator('.product_sort_container');
        this.itemprice=page.locator('.inventory_item_price');
    }

    async sortProducts(option){
        await this.sortdropdown.selectOption(option);
    }
}
