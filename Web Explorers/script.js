document.addEventListener('DOMContentLoaded', () => {
    let commandCenter = document.querySelector('#command-center');
    let gameCanvas = document.querySelector('#game-canvas');
    let command_center_button = document.querySelector('#command-center-btn');
    let sidebar_actions = document.querySelector('.sidebar-actions');
    let austronaut_btn = document.querySelector('#austronaut-btn');
    let background_music = document.querySelector('#background-music');
    let austronaut_count_display = document.querySelector('#austronaut_count');
    let iron_count = document.querySelector('#iron_count');
    let emoji = document.querySelector('.emoji');
    let research_center_btn = document.querySelector("#research-center-btn")
    let living_quarters = document.querySelector("#living-quarters")
    let electricity_btn = document.querySelector("#electricity-btn")
    let researchCenter = document.querySelector('#research_center')
    let sidebar_actions_research = document.querySelector('.sidebar-actions-research')
    let upgrade_btn_austronaut = document.querySelector('#upgrade-btn-austronaut')
    let upgrade_btn_carry_space = document.querySelector('#upgrade-btn-carry-space')

    electricity_btn.disabled = true;
    living_quarters.disabled = true;
    research_center_btn.disabled = false
    upgrade_btn_austronaut.disabled = true
    upgrade_btn_carry_space.disabled = true;
    background_music.volume = 0;
    commandCenter.style.border = "none";
    commandCenter.style.display = "none";
    researchCenter.style.border = "none";
    researchCenter.style.display = "none";
    let maxAustronautCount = 5;
    let isPlacing = false;
    let commandPlaced = false;
    let austronautCount = [];
    let ironCounter = [];
    austronaut_count_display.innerHTML = 0 + ` / ${maxAustronautCount}`;
    iron_count.innerHTML = 80;
    let selectedIron = null;
    let previousIron = null;
    let hasMineral = false;
    let mineralPerHarvest = 5;
    let researchPlaced = false;
    let isPlacingResearch = false;
    let upgradePrice = 25
    let upgradePrice2 = 35

    let selectedAustronaut = null;
    function isColliding(object1, object2) {
        const obj1 = object1.getBoundingClientRect();
        const obj2 = object2.getBoundingClientRect();

        return !(obj1.right < obj2.left || obj1.left > obj2.right || obj1.bottom < obj2.top || obj1.top > obj2.bottom);
    }
    

    command_center_button.addEventListener('click', () => {
        if (parseInt(iron_count.innerHTML) >= 50) {
            research_center_btn.disabled = false
            research_center_state = false
            iron_count.innerHTML = parseInt(iron_count.innerHTML) - 50;
            background_music.play();
            commandCenter.style.display = "block";
            commandCenter.style.border = "none";
            sidebar_actions.style.display = "none";
            isPlacing = true;
        }
        else if (parseInt(iron_count.innerHTML) < 50) {
            command_center_button.style.boxShadow = "0 5px 30px red";
            setTimeout(() => { command_center_button.style.boxShadow = "none" }, 1000);

        }
    });


    for (let i = 0; i < 9; i++) {
        spawnIron(Math.floor(Math.random() * 1600) + 'px', Math.floor(Math.random() * (800 - 50) + 50) + 'px');
    }



    document.addEventListener('mousemove', (event) => {
        if (isPlacing) {
            commandCenter.style.boxShadow = "0 5px 30px white";
            commandCenter.style.boxShadow = "0 5px 30px white";
            let clientXgrid = Math.round(event.clientX / 50);
            let clientYgrid = Math.round(event.clientY / 50);
            commandCenter.style.left = Math.round(clientXgrid) * 50 - 50 + 'px';
            commandCenter.style.top = Math.round(clientYgrid) * 50 - 50 + 'px';
            if (ironCounter.some(iron => isColliding(commandCenter, iron))) {
                commandCenter.style.boxShadow = "0 5px 30px red";
            };

        } else if (commandPlaced) {
            commandCenter.addEventListener('click', () => {
                commandCenter.style.boxShadow = "0 5px 30px white";
                researchCenter.style.boxShadow = "none";
                sidebar_actions.style.display = "block";
                upgrade_btn_austronaut.disabled = true;
                upgrade_btn_carry_space.disabled = true;
                austronaut_btn.disabled = false;
            });

        }
    });

    commandCenter.onclick = () => {
        if (!isPlacing) return;
        isPlacing = false;
        commandPlaced = true;
        commandCenter.style.boxShadow = "none";
    }

    research_center_btn.addEventListener('click', () => {
        if (parseInt(iron_count.innerHTML) >= 40) {
            iron_count.innerHTML = parseInt(iron_count.innerHTML) - 40;
            background_music.play();
            researchCenter.style.display = "block";
            researchCenter.style.border = "none";
            sidebar_actions.style.display = "none";
            isPlacingResearch = true;
        }
        else if (parseInt(iron_count.innerHTML) < 40) {
            research_center_btn.style.boxShadow = "0 5px 30px red";
            setTimeout(() => { research_center_btn.style.boxShadow = "none" }, 1000);

        }
    });

    document.addEventListener('mousemove', (event) => {
        if (isPlacingResearch) {
            researchCenter.style.boxShadow = "0 5px 30px white";
            researchCenter.style.boxShadow = "0 5px 30px white";
            let clientXgrid = Math.round(event.clientX / 50);
            let clientYgrid = Math.round(event.clientY / 50);
            researchCenter.style.left = Math.round(clientXgrid) * 50 - 50 + 'px';
            researchCenter.style.top = Math.round(clientYgrid) * 50 - 50 + 'px';
            if (ironCounter.some(iron => isColliding(researchCenter, iron))) {
                researchCenter.style.boxShadow = "0 5px 30px red";
            };

        } else if (researchPlaced) {
            researchCenter.addEventListener('click', () => {
                researchCenter.style.boxShadow = "0 5px 30px white";
                commandCenter.style.boxShadow = "none";
                sidebar_actions.style.display = "block";
                upgrade_btn_austronaut.disabled = false;
                upgrade_btn_carry_space.disabled = false;
                austronaut_btn.disabled = true;
            });

        }
    });

    researchCenter.onclick = () => {
        if (!isPlacingResearch) return;
        isPlacingResearch = false;
        researchPlaced = true;
        researchCenter.style.boxShadow = "none";
    }

    upgrade_btn_austronaut.addEventListener('click', () => {
        if(parseInt(iron_count.innerHTML) >= upgradePrice) {
        iron_count.innerHTML = Math.round(iron_count.innerHTML - upgradePrice)
        maxAustronautCount = maxAustronautCount + 1;
        upgradePrice *= 1.2;
        }
        upgrade_btn_austronaut.innerHTML = `Збільшити місце для астронавтів<strong>-${Math.round(upgradePrice)}</strong><img src="./Images/iron.png" class="emoji3"></img>`
        austronaut_count_display.innerHTML = austronautCount.length + ` / ${maxAustronautCount}`;
    });

    upgrade_btn_carry_space.addEventListener('click', () => {
        if(parseInt(iron_count.innerHTML) >= upgradePrice2) {
        iron_count.innerHTML = Math.round(iron_count.innerHTML - upgradePrice2)
        mineralPerHarvest = mineralPerHarvest + 2;
        upgradePrice2 *= 1.3;
        }
        upgrade_btn_carry_space.innerHTML = `Збільшити кількість заліза на 2 за 1 похід <strong>-${Math.round(upgradePrice2)}</strong><img src="./Images/iron.png" class="emoji4">`
    });


    document.addEventListener('contextmenu', (event) => {
        event.preventDefault();
        if (!selectedAustronaut) return;
        let currentLeft = getComputedStyle(selectedAustronaut).left;
        let currentTop = getComputedStyle(selectedAustronaut).top;
        selectedAustronaut.style.transition = "none";
        selectedAustronaut.style.left = currentLeft;
        selectedAustronaut.style.top = currentTop;
    });



    austronaut_btn.addEventListener('click', () => {
        if (austronautCount.length >= maxAustronautCount) {
            alert("Недостатньо місця для астронавта!");
            return;
        }
        commandCenter.style.boxShadow = "none";
        sidebar_actions.style.display = "none";
        let NewAustronaut = document.createElement('img');
        NewAustronaut.src = './Images/austronaut_backward.png';
        NewAustronaut.alt = 'Астронавт';
        NewAustronaut.id = `austronaut-${austronautCount.length}`;
        NewAustronaut.isMoving = false;
        NewAustronaut.classList.add('austronaut');
        NewAustronaut.width = 25;
        NewAustronaut.height = 50;
        NewAustronaut.style.display = 'block';
        NewAustronaut.style.position = 'absolute';
        NewAustronaut.style.transition = 'left 0.3s linear, top 0.3s linear';
        NewAustronaut.style.left = parseInt(commandCenter.style.left.replace('px', '')) + austronautCount.length * 20 + 'px';
        austronaut_count_display.textContent = austronautCount.length + 1 + ` / ${maxAustronautCount}`;
        NewAustronaut.style.top = parseInt(commandCenter.style.top.replace('px', '')) + 50 + 'px';
        document.querySelector('#game-images').appendChild(NewAustronaut);
        austronautCount.push(NewAustronaut);

        NewAustronaut.addEventListener('click', (event) => {
            selectedAustronaut = event.currentTarget;
            selectedAustronaut.style.boxShadow = "0 5px 30px white";
        })



    });

    function updateAstronautDirection(astronaut, velocityX, velocityY, image_left, image_right, image_backward) {

        if (Math.abs(velocityX) > Math.abs(velocityY)) {
            if (velocityX > 0) {
                astronaut.src = image_right; 
            } else {
                astronaut.src = image_left;
            }

        } else {
            if (velocityY > 0) {
                astronaut.src = image_backward;
            } else {
                astronaut.src = './Images/austronaut_forward.png';
            }

        }
    }


    function moveToIron(austronaut, iron) {

        if(!iron || !austronaut) return;
        if(austronaut.isMoving) return;
        austronaut.isMoving = true;

        let ironX = parseInt(iron.style.left) + iron.width / 2;
        let ironY = parseInt(iron.style.top) + iron.height / 2;

        let currentX = parseFloat(austronaut.style.left) + austronaut.width / 2;
        let currentY = parseFloat(austronaut.style.top) + austronaut.height / 2;

        let distanceX = ironX - currentX;
        let distanceY = ironY - currentY;
        updateAstronautDirection(austronaut, distanceX, distanceY, './Images/austronaut_left.png', './Images/austronaut_right.png', './Images/austronaut_backward.png');

        let targetX = ironX - austronaut.width / 2;
        let targetY = ironY - austronaut.height / 2;

        let distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

        let speed = 200;
        let time = distance / speed;

        austronaut.style.transition = `left ${time}s linear, top ${time}s linear`;

        austronaut.style.left = targetX + 'px';
        austronaut.style.top = targetY + 'px';

        setTimeout(() => {


            hasMineral = true;

            let commandCenterX = parseInt(commandCenter.style.left) + commandCenter.width / 2;
            let commandCenterY = parseInt(commandCenter.style.top) + commandCenter.height / 2;

            let returnCurrentX = parseFloat(austronaut.style.left) + austronaut.width / 2;
            let returnCurrentY = parseFloat(austronaut.style.top) + austronaut.height / 2;

            let returnDistanceX = commandCenterX - returnCurrentX;
            let returnDistanceY = commandCenterY - returnCurrentY;
            updateAstronautDirection(austronaut, returnDistanceX, returnDistanceY, './Images/austronaut_left_ore.png', './Images/austronaut_right_ore.png', './Images/austronaut_backward_ore.png');

            let returnTargetX = commandCenterX - austronaut.width / 2;
            let returnTargetY = commandCenterY - austronaut.height / 2;

            let returnDistance = Math.sqrt(returnDistanceX * returnDistanceX + returnDistanceY * returnDistanceY);

            let returnSpeed = 150;
            let returnTime = returnDistance / returnSpeed;

            austronaut.style.transition = `left ${returnTime}s linear, top ${returnTime}s linear`;
            austronaut.style.left = returnTargetX + 'px';
            austronaut.style.top = returnTargetY + 'px';
            setTimeout(() => {

                if (isColliding(austronaut, commandCenter)) {
                    austronaut.style.display = "none";
                    iron_count.innerHTML = parseInt(iron_count.innerHTML) + mineralPerHarvest;
                    setTimeout(() => {
                        austronaut.style.display = "block";
                        moveToIron(austronaut, iron);
                    }, 1000);
                }

                austronaut.isMoving = false;
                hasMineral = false;

            }, returnTime * 1000);
        }, time * 1000);
    }


    function spawnIron(xValue, yValue) {
        let NewIron = document.createElement('img');
        NewIron.src = './Images/iron.png';
        NewIron.alt = 'Залізо';
        NewIron.id = `iron-${ironCounter.length}`;
        NewIron.width = 120;
        NewIron.height = 120;
        NewIron.style.display = 'block';
        NewIron.style.position = 'absolute';
        NewIron.style.left = xValue;
        NewIron.style.top = yValue;
        document.querySelector('#game-images').appendChild(NewIron);
        ironCounter.push(NewIron);
        NewIron.addEventListener('click', clickedIron);
    }

    function clickedIron(event) {
        if (!selectedAustronaut) return;
        if (selectedAustronaut.isMoving) return;
        if (event.target.id && event.target.id.startsWith('iron-')) {
            event.target.style.boxShadow = '0 5px 30px white';
            if (previousIron) {
                previousIron.style.boxShadow = "none";
            }


            selectedIron = event.target;
            previousIron = selectedIron;

            moveToIron(selectedAustronaut, selectedIron);
            selectedAustronaut.style.boxShadow = "none";
            event.target.style.boxShadow = "none";
            return event.target;
        }
    }


});



