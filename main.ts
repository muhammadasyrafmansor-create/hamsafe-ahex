let Kelembapan = 0
basic.showString("HAI")
basic.forever(function on_forever() {
    
    Kelembapan = pins.analogReadPin(AnalogReadWritePin.P2)
    if (input.buttonIsPressed(Button.A)) {
        basic.showNumber(Kelembapan)
    }
    
    if (Kelembapan >= 139) {
        rekabit.setAllRgbPixelsColor(0xff0000)
        basic.showIcon(IconNames.Sad)
        music.ringTone(988)
    } else if (Kelembapan == 138) {
        rekabit.setAllRgbPixelsColor(0xffff00)
        basic.showIcon(IconNames.Asleep)
        music.ringTone(131)
    } else {
        rekabit.setAllRgbPixelsColor(0x00ff00)
        basic.showIcon(IconNames.Happy)
        music.stopAllSounds()
    }
    
})
