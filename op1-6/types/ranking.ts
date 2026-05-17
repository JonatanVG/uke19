class Ranking {
  first: number;
  second: number;
  third: number;
  fourth: number;
  fifth: number;
  sixth: number;

  constructor(first = 0, second = 0, third = 0, fourth = 0, fifth = 0, sixth = 0) {
    this.first = first;
    this.second = second;
    this.third = third;
    this.fourth = fourth;
    this.fifth = fifth;
    this.sixth = sixth;
  }
}

export { Ranking };