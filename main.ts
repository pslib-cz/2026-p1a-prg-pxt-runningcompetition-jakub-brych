let gameStarted: boolean = false
type States = "ready" | "running" | "finish";

let state = "ready"
let start: number
let timer: number

radio.setFrequencyBand(13)
radio.setTransmitPower(4)
radio.setGroup(46)

basic.forever(function () {
    input.onButtonPressed(Button.B, function () {
        gameStarted = true
        let state2: States = "running"
        radio.sendValue("Started", 1)
        timer = input.runningTime()
        timer -= timer
        basic.showNumber(timer, 200)
    })
    radio.onReceivedValue(function (name: "End", value: number) {
        basic.showNumber(value)
    })
})
