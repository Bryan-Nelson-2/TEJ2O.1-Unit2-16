/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: XXX
 * Created on: Sep 2020
 * This program ...
*/

// variables
let distanceOfObstacle: number = 0

// cleans
radio.setGroup(15)
basic.clearScreen()
basic.showIcon(IconNames.Giraffe)

// radio get
radio.onReceivedString(function (receivedString: string) {
    basic.clearScreen()
    basic.showString(receivedString)
    basic.showIcon(IconNames.Happy)
})

// grabs distance
while (true) {
    distanceOfObstacle = sonar.ping(
        DigitalPin.P12,
        DigitalPin.P13,
        PingUnit.Centimeters
    )
    if (distanceOfObstacle < 10) {
        basic.clearScreen()
        basic.showNumber(distanceOfObstacle)
        radio.sendString('Too Close bub')
        basic.pause(1000)
    } else {
        basic.clearScreen()
        basic.showNumber(distanceOfObstacle)
        radio.sendString("")
        basic.pause(1000)
    }
}