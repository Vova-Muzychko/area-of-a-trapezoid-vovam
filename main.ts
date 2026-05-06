game.splash("Lets calculate the area and perimeter of a rectangle")
let length = game.askForNumber("what is the length (cm)")
let width = game.askForNumber("what is the width (cm)")
let perimeter = 2 * (length + width)
let area = length * width
game.splash("the perimeter of the rectangle with length" + length + "cm and width" + width + "cm is" + perimeter + "cm")
area = length * width
game.splash("the area of the rectangle with length" + length + "cm and width" + width + "cm is" + area + "cm^2")
