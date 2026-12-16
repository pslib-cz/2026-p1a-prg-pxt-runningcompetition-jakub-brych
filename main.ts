type States = "ready" | "running" | "finish";

//proměnné
let state: States = "ready"
let start: number
let timer: number
let endTime: number

//komunikace
radio.setFrequencyBand(13)
radio.setTransmitPower(4)
radio.setGroup(46)

//main loop
basic.forever(function () {
    timer = input.runningTime()

    //Startuje hru, odesílá příkaz konci
    input.onButtonPressed(Button.B, function () {
        if (state === "ready") {
            let state: States = "running"
            radio.sendValue("Started", 1)
            timer -= timer
            basic.showNumber(timer)
        }
        //Pokud hra už začala, nesmí být odstartována znovu
        else
            basic.showIcon(IconNames.No, 1000)
    })

    //Po přijatí konce, uloží finalní čas a odešle ho pro zobrazení konci
    radio.onReceivedValue(function (name: "End", value: number) { 
        endTime = timer
        basic.showNumber(endTime)
        if (state = "running") {
            let state: States = "running"
            radio.sendValue("Started", 1)
            timer -= timer
            basic.showNumber(timer)
        }
        //Pokud hra už začala, nesmí být odstartována znovu
        else
            basic.showIcon(IconNames.No, 1000)
    })

    //Po přijatí konce, uloží finalní čas a odešle ho pro zobrazení konci
    radio.onReceivedValue(function (name: "End", value: number) { 
        endTime = timer
        basic.showNumber(endTime)
        timer -= timer
        let state: States = "finish"
        radio.sendValue("endTime", endTime)
    })
    
    //kontrola finalního času
        input.onLogoEvent(TouchButtonEvent.Pressed, function() {
            if (state === "finish") {
                basic.showNumber(endTime)
            }
            else
                basic.showIcon(IconNames.No)
    })

    //Resetuje časomíru a umožní další běh
    input.onButtonPressed(Button.A, function() {
        if (state === "finish") {
            let state:States = "ready"
        }
        else
            basic.showIcon(IconNames.No)
    })
})

