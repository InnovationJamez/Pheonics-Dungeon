/*
name : chracter name
level : default 1
exp : gained experience
nextLevel : exp to next level
health : self explainatory
maxHealth : 
strength : attack power
defence : damage reduction from attacks
luck : chance if dodging attack or getting critial hit
speed : turn order
*/

const UPGRADE = 20;

const BASE_HEALTH = 10;

const NEXT_LEVEL = 10;

class Character {
  constructor(name, dex, strength, defence, luck, speed) {
    // set by the player
    this.name = name;
    this.dex = dex
    this.strength = strength;
    this.defence = defence;
    this.luck = luck;
    this.speed = speed;
    // calculated values
    this.nextLevel = 100;
    this.health = 10;
    this.maxHealth = 10;
    // experience values
    this.level = 1;
    this.exp = 0;
    this.nextExp = NEXT_LEVEL;
    // upgrade points // used to increase stats
    this.points = UPGRADE;
  }

  update(name, dex, strength, defence, luck, speed){
        this.name = name;
        this.dex = dex
        this.strength = strength;
        this.defence = defence;
        this.luck = luck;
        this.speed = speed;
        this.setHealth();
  }

  setHealth = () => {
    this.maxHealth = this.dex * BASE_HEALTH + BASE_HEALTH;
    this.health = this.maxHealth;
  }

  heal = (value) => {
    this.health += value;
    if(this.health > this.maxHealth){
        this.health = this.maxHealth;
    }
  }

  addExp = (value) => {
    this.exp += value;
    while(this.exp >= this.nextExp){
        this.level += 1;
        this.exp = this.exp - this.nextExp; // find remainder when next level removed
        this.nextLevel *= 2;
        this.points += this.level * 2;
    }
  }
}


const MAGE = new Character("Mage", 2, 2, 2, 6, 4);

const HERO = new Character("Hero", 2, 2, 2, 6, 4);

const FIGHTER = new Character("Fighter", 2, 2, 2, 6, 4);

const SWORD = new Character("Sworsman", 2, 2, 2, 6, 4);