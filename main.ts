/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Bryan
 * Created on: Dec 18 2025
 * This program tells another microbit in the same radio group to show the text too close when within 10 cm of sonar
*/

// variables
let distanceToObjest: number = 0

// setup/cleanup
radio.setGroup(16)
basic.clearScreen()
basic.showIcon(IconNames.Happy)

while (true) {
    // gets the distance constantly
    distanceToObjest = sonar.ping(
        DigitalPin.P12,
        DigitalPin.P13,
        PingUnit.Centimeters
    )
    basic.showIcon(IconNames.Happy)

    if (distanceToObjest < 10) {
        radio.sendString("Too Close")
        basic.showIcon(IconNames.No)
        basic.pause(500)
    } else {
        basic.showIcon(IconNames.Yes)
        basic.pause(500)
    }
}