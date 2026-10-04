let colors: number[] = []
let blockImage: Image = null
let towerTop = 0
let tower: Sprite[] = []
let colorIndex = 0
let placedImage: Image = null
let newCenter = 0
let score = 0
let overlapWidth = 0
let overlapRight = 0
let previousBlock: Sprite = null
let currentBlock: Sprite = null
let overlapLeft = 0
let gameEnded = false
let gameStarted = false
let blockWidth = 50
let blockHeight = 6
let speed = 30
let direction = 1
let background: Image = null
let titleScreen: Image = null

function getBlockColor() {
    colors = [
        9,
        10,
        11,
        12,
        2,
        8,
        3,
        7
    ]
    return colors[colorIndex % colors.length]
}

function makeBlock(width: number, color: number) {
    blockImage = image.create(width, blockHeight)
    blockImage.fill(color)
    blockImage.drawLine(0, 0, width - 1, 0, 15)
    return sprites.create(blockImage, SpriteKind.Player)
}

function createBackground() {
    background = image.create(160, 120)

    for (let y = 0; y <= 119; y++) {
        background.fillRect(0, y, 160, 1, 0)
    }

    background.fillCircle(132, 22, 10, 1)
    background.fillCircle(132, 22, 7, 14)

    background.setPixel(12, 18, 1)
    background.setPixel(24, 35, 1)
    background.setPixel(43, 14, 1)
    background.setPixel(57, 28, 1)
    background.setPixel(76, 12, 1)
    background.setPixel(91, 32, 1)
    background.setPixel(111, 16, 1)
    background.setPixel(146, 42, 1)
    background.setPixel(18, 57, 1)
    background.setPixel(38, 47, 1)
    background.setPixel(67, 52, 1)
    background.setPixel(101, 61, 1)
    background.setPixel(123, 49, 1)
    background.setPixel(151, 70, 1)

    scene.setBackgroundImage(background)
}

function createTitleScreen() {
    titleScreen = image.create(160, 120)
    titleScreen.fill(0)

    titleScreen.fillCircle(132, 22, 10, 1)
    titleScreen.fillCircle(132, 22, 7, 14)

    titleScreen.setPixel(12, 18, 1)
    titleScreen.setPixel(24, 35, 1)
    titleScreen.setPixel(43, 14, 1)
    titleScreen.setPixel(57, 28, 1)
    titleScreen.setPixel(76, 12, 1)
    titleScreen.setPixel(91, 32, 1)
    titleScreen.setPixel(111, 16, 1)
    titleScreen.setPixel(146, 42, 1)
    titleScreen.setPixel(18, 57, 1)
    titleScreen.setPixel(38, 47, 1)
    titleScreen.setPixel(67, 52, 1)
    titleScreen.setPixel(101, 61, 1)
    titleScreen.setPixel(123, 49, 1)
    titleScreen.setPixel(151, 70, 1)

    scene.setBackgroundImage(titleScreen)

    game.splash("JUST ONE MORE BLOCK", "by Tayyaba Shaikh ^_^")
    game.splash("PRESS A / TAP", "to start")
}

function placeBlock() {
    if (!gameStarted || gameEnded) {
        return
    }

    overlapLeft = Math.max(currentBlock.left, previousBlock.left)
    overlapRight = Math.min(currentBlock.right, previousBlock.right)
    overlapWidth = overlapRight - overlapLeft

    if (overlapWidth <= 0) {
        currentBlock.destroy()
        gameEnded = true
        game.splash("Game Over :P", "Score: " + score)
        return
    }

    newCenter = Math.idiv(overlapLeft + overlapRight, 2)
    blockWidth = overlapWidth

    if (blockWidth < 3) {
        currentBlock.destroy()
        gameEnded = true
        game.splash("GAME OVER", "Score: " + score)
        return
    }

    placedImage = image.create(blockWidth, blockHeight)
    placedImage.fill(getBlockColor())
    placedImage.drawLine(0, 0, blockWidth - 1, 0, 15)

    currentBlock.setImage(placedImage)
    currentBlock.x = newCenter
    currentBlock.vx = 0

    previousBlock = currentBlock
    score += 1
    info.setScore(score)
    colorIndex += 1
    speed += 3

    tower.push(previousBlock)

    towerTop = previousBlock.y - blockHeight

    if (towerTop < 38) {
        shiftTowerDown(40)
        towerTop = previousBlock.y - blockHeight
    }

    currentBlock = makeBlock(blockWidth, getBlockColor())
    currentBlock.y = towerTop

    if (score % 2 == 0) {
        currentBlock.x = 140
        direction = -1
    } else {
        currentBlock.x = 20
        direction = 1
    }

    currentBlock.vx = speed * direction
}

function shiftTowerDown(amount: number) {
    for (let block of tower) {
        block.y += amount
    }

    towerTop += amount
}

function startGame() {
    for (let block of tower) {
        block.destroy()
    }

    tower = []

    createBackground()

    score = 0
    blockWidth = 50
    blockHeight = 6
    speed = 30
    direction = 1
    colorIndex = 0
    gameStarted = true
    gameEnded = false

    info.setScore(0)

    previousBlock = makeBlock(blockWidth, getBlockColor())
    previousBlock.x = 80
    previousBlock.y = 114

    tower.push(previousBlock)

    towerTop = previousBlock.y - blockHeight

    currentBlock = makeBlock(blockWidth, getBlockColor())
    currentBlock.x = 30
    currentBlock.y = towerTop
    currentBlock.vx = speed
}

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!gameStarted || gameEnded) {
        startGame()
    } else {
        placeBlock()
    }
})

createTitleScreen()

game.onUpdate(function () {
    if (!gameStarted || gameEnded || currentBlock == null) {
        return
    }

    if (currentBlock.left <= 0) {
        currentBlock.left = 0
        currentBlock.vx = Math.abs(currentBlock.vx)
    }

    if (currentBlock.right >= 160) {
        currentBlock.right = 160
        currentBlock.vx = 0 - Math.abs(currentBlock.vx)
    }
})
