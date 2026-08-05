Kelembapan = 0
basic.show_string("HAI")

def on_forever():
    global Kelembapan
    Kelembapan = pins.analog_read_pin(AnalogReadWritePin.P2)
    if input.button_is_pressed(Button.A):
        basic.show_number(Kelembapan)
    if Kelembapan >= 139:
        rekabit.set_all_rgb_pixels_color(0xff0000)
        basic.show_icon(IconNames.SAD)
        music.ring_tone(988)
    elif Kelembapan == 138:
        rekabit.set_all_rgb_pixels_color(0xffff00)
        basic.show_icon(IconNames.ASLEEP)
        music.ring_tone(131)
    else:
        rekabit.set_all_rgb_pixels_color(0x00ff00)
        basic.show_icon(IconNames.HAPPY)
        music.stop_all_sounds()
basic.forever(on_forever)
