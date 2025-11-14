import random
from typing import List, Tuple

people = [
    "Erin",
    "Vanessa",
    "Elizabeth",
    "Micheal",
    "Theresa",
    "Alexander",
    "Henry",
    "Kalina",
]

unallowed_pairs = [
    ("Erin", "Vanessa"),
    ("Elizabeth", "Micheal"),
    ("Henry", "Kalina"),
]

def make_cycle(people: List[str]) -> List[str]:
    """
    Take a list of people and create unqiue pairings that don't contain unallowed pairs.
    """
    done = False
    while not done:
        done = True
        random.shuffle(people)
        people.append(people[0])

        for idx, person in enumerate(people[:-1]):
            if tuple(sorted([people[idx], people[idx+1]])) in unallowed_pairs:
                print(f"Found illegal pair {people[idx], people[idx+1]}. Retrying.")
                done  = False

    pairings = []
    for idx, person in enumerate(people[:-1]):
        if idx in (0, 3):
            pairings.append(("", ""))
        pairings.append((people[idx], people[idx+1]))
    
    
    
    return pairings



if __name__ == "__main__":

    pairing = make_cycle(people)

    with open("pairing.txt", "w") as f:
        for p0, p1 in pairing:
            f.write(f"{p0}, {p1}\n")