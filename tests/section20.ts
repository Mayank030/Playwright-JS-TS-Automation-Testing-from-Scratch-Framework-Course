// Section 20: Understand TypeScript Basics and Refactor Playwright Framework to TypeScript

// JS vs TS

// JS
let js_message = "Hello"  // can store number in this variable but in ts we explicitly mentioned the type, so it cannot be overridden
let jsage = 10;

// TS
let ts_message : string = "Hello";
let age: number = 20;
let is_active: boolean = true;

let numbers: number[] = [1,2,3,4]
let data: any[] = ["message",23,true];

let unknown: any = "Datatype not sure";
unknown = 3;

function addition(a: number,b: number): number{
    return a+b
}
addition(3,4)

let object: {name:string, age:number} = {name: "May", age: 20};

import {expect, type Locator, type Page} from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartProducts: Locator;
    readonly productsText: Locator;
    readonly cart: Locator;
    readonly orders: Locator;
    readonly checkout: Locator;

    constructor(page:Page) {
        this.page = page;
        this.cartProducts = page.locator("div li").first();
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
        this.checkout = page.locator("text=Checkout");

    }
}