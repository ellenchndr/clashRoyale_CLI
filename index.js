// #!/usr/bin/env node

import chalk from 'chalk';
import inquirer from 'inquirer';
import figlet from 'figlet';

const sleep = (ms = 2000) => new Promise((r) => setTimeout(r, ms));

const kingLaugh = `
  HE HE HE HAW!
     👑
    (XD)
`;

const kingAngry = `
    GRRRR!
     👑
    (>_<)
`;

const ARENAS = {
  1: `
   _   _   _   _
  / \\ / \\ / \\ / \\
 ( ò,ó| o,o | >,< | ^,^ )
  \\_/ \\_/ \\_/ \\_/
   |||||||||||||
  `,
  
  2: `
      .-.
     (o.o)
      |=|
     __|__
   //.=|=.\\\\
  // .=|=. \\\\
  `,

  3: `
       <>
      .--.
      |  |        _____
      |  |       /     \\
      |  |      |=======|
      |  |      | BARB  |
      |__|      |=======|
     /    \\     \\_____/
  `
};

const QUESTIONS = {
    1: [ // Goblin Stadium Questions
        {
            q: "A Goblin Barrel is flying at your tower. You have 'The Log'. When do you drop it?",
            choices: ["Immediately", "Right before it lands", "Wait until they stab you"],
            correct: "Right before it lands"
        },
        {
            q: "How many Goblins spawn from the Goblin Gang?",
            choices: ["3 Goblins", "5 Goblins", "6 Goblins"],
            correct: "5 Goblins"
        },
        {
            q: "Which Goblin is the imposter (Does not exist)?",
            choices: ["Dart Goblin", "Mega Goblin", "Spear Goblin"],
            correct: "Mega Goblin"
        }
    ],
    2: [ // Bone Pit Questions
        {
            q: "What is the hard counter to a Skeleton Army?",
            choices: ["P.E.K.K.A", "Zap Spell", "Inferno Tower"],
            correct: "Zap Spell"
        },
        {
            q: "True or False: The Giant Skeleton drops a bomb that deals massive damage.",
            choices: ["True", "False", "Only if he feels like it"],
            correct: "True"
        },
        {
            q: "Which building is found in the Bone Pit?",
            choices: ["Bomb Tower", "X-Bow", "Elixir Collector"],
            correct: "Bomb Tower"
        }
    ],
    3: [ // Barbarian Bowl Questions
        {
            q: "You see Elite Barbarians at the bridge. What is the correct emotion?",
            choices: ["Happiness", "Pure Panic", "Confusion"],
            correct: "Pure Panic"
        },
        {
            q: "How much Elixir does the Barbarian Hut cost?",
            choices: ["5", "6", "7"],
            correct: "7"
        },
        {
            q: "The Rage Spell makes troops move and attack faster. Does it deal damage?",
            choices: ["Yes, a little bit", "No, only boosts speed", "Yes, tons of damage"],
            correct: "Yes, a little bit" 
        }
    ]
};

async function welcome() {
    console.clear();

    console.log(chalk.yellow(figlet.textSync('CLASH QUIZ', { horizontalLayout: 'full' })));

    process.stdout.write(chalk.blue("Loading Arena... "));
    await sleep(800);
    process.stdout.write(chalk.blue("50%... "));
    await sleep(2000); 
    process.stdout.write(chalk.green("100%\n\n"));

    console.log(chalk.bgGreen.white.bold(" TIP: ") + " Losing is not an option... unless you have lag.\n");
}

async function askName(){
    const answers = await inquirer.prompt({
        type: 'input',
        name: 'playerName',
        message: 'What is your name: ',
        default(){
            return 'Clasher';
        }
    });

    const name = answers.playerName;
    console.log(chalk.green(`\nWelcome, ${name} to the Arena!\n`));
}

async function selectArena() {
    const answers = await inquirer.prompt([
        {
            type: 'list',
            name: 'arena_id',
            message: 'Select your starting arena: [1-3]: ',
            choices: [
                { name: 'Arena 1: Goblin Stadium 🌿', value: 1 },
                { name: 'Arena 2: Bone Pit 💀', value: 2 },
                { name: 'Arena 3: Barbarian Bowl ⚔️', value: 3 }
            ],
        }
    ]);

    const selectedId = answers.arena_id;
    console.log(chalk.green(`\nMap selected! Traveling to Arena...\n`));
    await loadArena(selectedId);
    await startQuiz(selectedId);
}

async function loadArena(arenaId) {   
    console.clear();

    const art = ARENAS[arenaId];

    if (arenaId === 1) {
      console.log(chalk.greenBright(art)); 
      console.log(chalk.green.bold(`\n=== GOBLIN STADIUM ===\n`));
    } 
    else if (arenaId === 2) {
        console.log(chalk.red(art)); 
        console.log(chalk.red.bold(`\n=== BONE PIT ===\n`));
    }
    else {
        console.log(chalk.white(art));
        console.log(chalk.bold(`\n=== BARBARIAN BOWL ===\n`));
    }
}

async function startQuiz(arenaId) {
    const questions = QUESTIONS[arenaId];
    let score = 0;

    for(let i=0; i<questions.length; i++) {
        const qData = questions[i];
        const answer = await inquirer.prompt([
            {
                type: 'list',
                name: 'userChoice',
                message: qData.q,
                choices: qData.choices
            }
        ]);

        if (answer.userChoice === qData.correct) {
            console.log(chalk.green(kingLaugh));
            console.log(chalk.cyan("Correct! Well Played!"));
            score++;
        } else {
            console.log(chalk.red(kingAngry));
            console.log(chalk.red(`Wrong! The correct answer was: ${qData.correct}`));
        }
        
        console.log(chalk.gray("-------------------------------"));
        await sleep(1500);
    }

    finishGame(score);
}

function finishGame(score) {
    console.clear();
    console.log(chalk.yellow(figlet.textSync('GAME OVER')));
    
    if (score === 3) {
        console.log(chalk.green(`\n🏆 PERFECT SCORE! (3/3)`));
        console.log("You are ready for Ultimate Champion league.");
    } else if (score === 2) {
        console.log(chalk.blue(`\n👍 GOOD GAME! (2/3)`));
        console.log("Not bad, but you missed a fireball.");
    } else {
        console.log(chalk.red(`\n💀 OOF... ( ${score}/3 )`));
        console.log("Back to Training Camp with you!");
    }
}

await welcome();
await askName();
await selectArena();