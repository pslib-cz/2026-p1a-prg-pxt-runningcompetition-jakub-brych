radio.setFrequencyBand(0); //0-83
radio.setTransmitPower(4); //0-7 dBm

radio.setGroup(0); //0-255

type States = "ready" | "running" | "finish";
let state: States = "ready";

//todo

radio.setFrequencyBand(13) //0-83
radio.setTransmitPower(4) //0-7 dBm
radio.setGroup(46) //0-255

let acctualLight = 0
let refferenceLight: number = 0
let tresholdLight = 30
let start: number
let gameStarted: boolean = false

for (let i = 1; i < 6; i += 1) {
    acctualLight += input.lightLevel()
}
refferenceLight = acctualLight /= 5;

basic.forever(function () {
    acctualLight = input.lightLevel()
    if (refferenceLight - acctualLight < tresholdLight)
        gameStarted = true
    start = control.millis()
    basic.showNumber(control.millis())
})