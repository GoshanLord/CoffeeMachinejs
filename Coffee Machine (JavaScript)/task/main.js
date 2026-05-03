const input = require('sync-input');
let water = 400
let milk = 540
let beans = 120
let cups = 9
let dollars = 550
while (true) {
    let action = input('Write action (buy, fill, take, remaining, exit):\n');
    if (action === "exit") {
        break;
    }
    switch (action) {
        case "buy":
            let buying = Number(input(`What do you want to buy? 1 - espresso, 2 - latte, 3 - cappuccino:\n`))
            switch (buying) {
                case 1:
                    if (water < 250) {
                        console.log("Sorry, not enough water!")
                    } else if (beans < 16) {
                        console.log("Sorry, not enough coffee beans!")
                    } else if (cups < 1) {
                        console.log("Sorry, not enough disposable cups!")
                    } else if (water >= 250 && beans >= 16 && cups >= 1) {
                        console.log("I have enough resources, making you a coffee!");
                        water -= 250;
                        beans -= 16;
                        cups -= 1;
                        dollars += 4;
                    }
                    break;
                case 2:
                    if (water >= 350 && milk >= 75 && beans >= 20 && cups >= 1) {
                        console.log("I have enough resources, making you a coffee!");
                        water -= 350;
                        milk -= 75;
                        beans -= 20;
                        cups -= 1;
                        dollars += 7;
                    } else if (water < 350) {
                        console.log("Sorry, not enough water!")
                    } else if (milk < 75) {
                        console.log("Sorry, not enough milk!")
                    } else if (beans < 20) {
                        console.log("Sorry, not enough coffee beans!")
                    } else if (cups < 1) {
                        console.log("Sorry, not enough disposable cups!");
                    }
                    break;
                case 3:
                    if (water >= 200 && milk >= 100 && beans >= 12 && cups >= 1) {
                        console.log("I have enough resources, making you a coffee!");
                        water -= 200;
                        milk -= 100;
                        beans -= 12;
                        cups -= 1;
                        dollars += 6;
                    } else if (water < 200) {
                        console.log("Sorry, not enough water!")
                    } else if (milk < 100) {
                        console.log("Sorry, not enough milk!")
                    } else if (beans < 12) {
                        console.log("Sorry, not enough coffee beans!")
                    } else if (cups < 1) {
                        console.log("Sorry, not enough disposable cups!");
                    }
                    break;
            }
            break;
        case "remaining":
            console.log(`The coffee machine has:
                ${water} ml of water
                ${milk} ml of milk
                ${beans} g of coffee beans
                ${cups} disposable cups
                $${dollars} of money`);
            break;
        case "fill":
            let addWater = Number(input("Write how many ml of water you want to add:\n"));
            water += addWater;
            let addMilk = Number(input("Write how many ml of milk you want to add:\n"));
            milk += addMilk;
            let addBeans = Number(input("Write how many grams of coffee beans you want to add:\n"));
            beans += addBeans;
            let addCups = Number(input("Write how many disposable cups you want to add:\n"));
            cups += addCups;
            break;
        case "take":
            console.log(`I gave you $${dollars}`);
            dollars = 0;
            break;
    }
}