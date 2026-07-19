from random import randint

min_number = int(input("Enter the minimum number"))
max_number=  int(input("Enter the max number"))

if max_number < min_number :
    print("invalid numbers entered")
else:
    rnd_number = randint(min_number,max_number)
    print(rnd_number)