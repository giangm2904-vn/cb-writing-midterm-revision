// Nội dung câu hỏi, đáp án và ghi chú. Sửa chữ trong dấu ngoặc kép là được.
const QUIZ = {
 "title": "Writing Midterm Revision",
 "charts": {
  "c1": {
   "title": "Chart 1. Visitors to the Mind Space library, 2015–2027",
   "unit": "",
   "x": [
    2015,
    2017,
    2019,
    2021,
    2023,
    2025,
    2027
   ],
   "forecastFrom": 2023,
   "max": 240,
   "step": 50,
   "series": [
    {
     "name": "Visitors",
     "v": [
      100,
      120,
      200,
      80,
      110,
      130,
      160
     ]
    }
   ]
  },
  "c2": {
   "title": "Chart 2. How people in Zeeland travel to work (%), 2020–2024",
   "unit": "%",
   "x": [
    2020,
    2021,
    2022,
    2023,
    2024
   ],
   "max": 60,
   "step": 10,
   "series": [
    {
     "name": "Bus",
     "v": [
      40,
      42,
      45,
      48,
      50
     ]
    },
    {
     "name": "Bike",
     "v": [
      12,
      15,
      19,
      22,
      25
     ]
    },
    {
     "name": "Car",
     "v": [
      30,
      26,
      22,
      18,
      15
     ]
    },
    {
     "name": "Walking",
     "v": [
      18,
      17,
      14,
      12,
      10
     ]
    }
   ]
  },
  "c3": {
   "title": "Chart 3. Number of students in three Mind Space clubs, 2020–2024",
   "unit": "",
   "x": [
    2020,
    2021,
    2022,
    2023,
    2024
   ],
   "max": 60,
   "step": 10,
   "series": [
    {
     "name": "Writing",
     "v": [
      30,
      36,
      38,
      48,
      55
     ]
    },
    {
     "name": "Speaking",
     "v": [
      22,
      30,
      42,
      44,
      49
     ]
    },
    {
     "name": "Reading",
     "v": [
      10,
      14,
      18,
      22,
      28
     ]
    }
   ]
  },
  "c4": {
   "title": "Chart 4. Sources of electricity in Zeeland (%), 2018–2024",
   "unit": "%",
   "x": [
    2018,
    2020,
    2022,
    2024
   ],
   "max": 50,
   "step": 10,
   "series": [
    {
     "name": "Coal",
     "v": [
      40,
      40,
      40,
      40
     ]
    },
    {
     "name": "Solar",
     "v": [
      10,
      16,
      24,
      30
     ]
    },
    {
     "name": "Gas",
     "v": [
      35,
      30,
      24,
      20
     ]
    },
    {
     "name": "Wind",
     "v": [
      15,
      14,
      12,
      10
     ]
    }
   ]
  }
 },
 "parts": [
  {
   "title": "The IELTS Writing test",
   "qs": [
    {
     "n": 1,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "How many tasks are there in the IELTS Writing test?",
     "o": [
      "1",
      "2",
      "3",
      "4"
     ],
     "a": 1,
     "why": "IELTS Writing has 2 tasks: Task 1 and Task 2. You must do both.",
     "no": {},
     "fix": true
    },
    {
     "n": 2,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "How long is the whole IELTS Writing test?",
     "o": [
      "40 minutes",
      "50 minutes",
      "60 minutes",
      "90 minutes"
     ],
     "a": 2,
     "why": "You have 60 minutes for both tasks together.",
     "no": {
      "0": "40 minutes is the time for Task 2 only."
     },
     "fix": true
    },
    {
     "n": 3,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "How should you divide your time?",
     "o": [
      "Task 1: 20 minutes – Task 2: 40 minutes",
      "Task 1: 30 minutes – Task 2: 30 minutes",
      "Task 1: 40 minutes – Task 2: 20 minutes",
      "Task 1: 15 minutes – Task 2: 45 minutes"
     ],
     "a": 0,
     "why": "Task 2 is longer and gives more marks, so it needs more time: 20 + 40 = 60 minutes.",
     "no": {
      "1": "Task 2 needs more time than Task 1.",
      "2": "This is the wrong way round.",
      "3": "15 minutes is too short for Task 1."
     },
     "fix": false
    },
    {
     "n": 4,
     "k": "W",
     "src": "Format",
     "chart": null,
     "q": "Write a number.\nYou should write at least ______ words for Task 1.",
     "acc": [
      "150",
      "150 words"
     ],
     "why": "Task 1 = at least 150 words.",
     "tip": "250 words is for Task 2.",
     "comma": false
    },
    {
     "n": 5,
     "k": "W",
     "src": "Format",
     "chart": null,
     "q": "Write a number.\nYou should write at least ______ words for Task 2.",
     "acc": [
      "250",
      "250 words"
     ],
     "why": "Task 2 = at least 250 words.",
     "tip": "150 words is for Task 1.",
     "comma": false
    },
    {
     "n": 6,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "Which sentence is correct for IELTS Writing?",
     "o": [
      "It’s clear that sales increased.",
      "The figure didn’t change.",
      "There wasn’t a big difference.",
      "The figure did not change."
     ],
     "a": 3,
     "why": "Do not use short forms in IELTS Writing. Write the full form: did not.",
     "no": {
      "0": "It’s → It is",
      "1": "didn’t → did not",
      "2": "wasn’t → was not"
     },
     "fix": false
    },
    {
     "n": 7,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "Which Task 1 structure is common and easy to follow?",
     "o": [
      "Introduction – Body 1 – Body 2 – Conclusion",
      "Introduction – Overview – Body 1 – Body 2",
      "Overview – Introduction – Body 1 – Conclusion",
      "Introduction – Overview – Body 1 – Conclusion"
     ],
     "a": 1,
     "why": "Task 1 = Introduction, Overview, Body 1, Body 2. The Overview gives the main trends.",
     "no": {
      "0": "This is the structure for Task 2.",
      "2": "The Introduction comes first, and Task 1 does not need a Conclusion.",
      "3": "Task 1 needs Body 2, not a Conclusion."
     },
     "fix": false
    },
    {
     "n": 8,
     "k": "M",
     "src": "Format",
     "chart": null,
     "q": "Which Task 2 structure is common and easy to follow?",
     "o": [
      "Introduction – Overview – Body 1 – Body 2",
      "Introduction – Body 1 – Conclusion – Body 2",
      "Introduction – Body 1 – Body 2 – Conclusion",
      "Overview – Body 1 – Body 2 – Conclusion"
     ],
     "a": 2,
     "why": "Task 2 = Introduction, Body 1, Body 2, Conclusion.",
     "no": {
      "0": "This is the structure for Task 1.",
      "1": "The Conclusion must be the last paragraph.",
      "3": "Task 2 starts with an Introduction, not an Overview."
     },
     "fix": false
    }
   ]
  },
  {
   "title": "Task 1: Trends and predictions",
   "qs": [
    {
     "n": 9,
     "k": "M",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "The number of visitors ______ from 120 in 2017 to 200 in 2019.",
     "o": [
      "rose sharply",
      "rose sharp",
      "sharp rose",
      "was rise sharply"
     ],
     "a": 0,
     "why": "verb + adverb: rose sharply.",
     "no": {
      "1": "“sharp” is an adjective. After a verb, use an adverb: sharply.",
      "2": "An adjective cannot go before a verb here.",
      "3": "Do not use “was” with rise. The past of rise is rose."
     },
     "fix": false
    },
    {
     "n": 10,
     "k": "W",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Write ONE word (4 letters).\nThe number of visitors reached a p _ _ _ of 200 in 2019.",
     "acc": [
      "peak"
     ],
     "why": "reach a peak of + number = get to the highest point.",
     "tip": "The lowest point is “a low”.",
     "comma": false
    },
    {
     "n": 11,
     "k": "M",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "From 2015 to 2017, there was a ______ in the number of visitors.",
     "o": [
      "slightly rise",
      "slight rose",
      "slightly rose",
      "slight rise"
     ],
     "a": 3,
     "why": "a + adjective + noun: a slight rise.",
     "no": {
      "0": "“slightly” is an adverb. Before a noun, use an adjective: slight.",
      "1": "“rose” is a verb. After “a” we need a noun: rise.",
      "2": "adverb + verb cannot follow “there was a”."
     },
     "fix": false
    },
    {
     "n": 12,
     "k": "W",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Write ONE word (3 letters).\nIn 2021, the number of visitors hit a l _ _ of 80.",
     "acc": [
      "low"
     ],
     "why": "hit a low of + number = fall to the lowest point.",
     "tip": "The highest point is “a peak”.",
     "comma": false
    },
    {
     "n": 13,
     "k": "W",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Write the correct form of the verb.\nAfter ______ (rise) to 200 in 2019, the number of visitors dropped to 80 in 2021.",
     "acc": [
      "rising"
     ],
     "why": "After + V-ing: After rising.",
     "tip": "Do not write “After rose” or “After rise”.",
     "comma": false
    },
    {
     "n": 14,
     "k": "M",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "There was a big increase to 200 in 2019, followed by ______ to 80 in 2021.",
     "o": [
      "dropped sharply",
      "a sharp drop",
      "it dropped sharply",
      "sharply dropping"
     ],
     "a": 1,
     "why": "followed by + noun phrase: a sharp drop.",
     "no": {
      "0": "“dropped” is a verb. We need a noun.",
      "2": "“it dropped” is a clause. We need a noun.",
      "3": "Use a noun with an adjective: a sharp drop."
     },
     "fix": false
    },
    {
     "n": 15,
     "k": "S",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Correct ONE mistake. Rewrite the whole sentence.\nThe number of visitors rose to 200 in 2019 before dropped to 80 in 2021.",
     "acc": [
      "The number of visitors rose to 200 in 2019 before dropping to 80 in 2021.",
      "The number of visitors rose to 200 in 2019 before falling to 80 in 2021.",
      "The number of visitors rose to 200 in 2019 before it dropped to 80 in 2021.",
      "The number of visitors rose to 200 in 2019 before it fell to 80 in 2021."
     ],
     "why": "before + V-ing (before dropping), or before + S + V (before it dropped). Write in time order: 2019 first, then 2021.",
     "tip": "Do not write “before dropped”: the verb has no subject.",
     "comma": false
    },
    {
     "n": 16,
     "k": "M",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Question: The line graph shows the number of visitors to the Mind Space library from 2015 to 2023, with predictions to 2027.\nWhich is the best introduction?",
     "o": [
      "The line graph shows the number of visitors to the Mind Space library from 2015 to 2023, with predictions to 2027.",
      "The given graph illustrate how many people visited the Mind Space library between 2015 to 2023, with forecasts to 2027.",
      "The given graph illustrates how many people visited the Mind Space library between 2015 and 2023, with future forecasts to 2027.",
      "The given graph illustrates how much people visited the Mind Space library between 2015 and 2023, with future forecasts to 2027."
     ],
     "a": 2,
     "why": "Paraphrase the question: shows → illustrates; the number of visitors → how many people visited; from … to → between … and.",
     "no": {
      "0": "This copies the question.",
      "1": "The graph illustrates (-s); between 2015 and 2023.",
      "3": "People are countable, so use “how many”."
     },
     "fix": false
    },
    {
     "n": 17,
     "k": "S",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "Write a full sentence. Use all the words. Begin with: The number of visitors is …\nthe number of visitors / predict / rise / 160 / 2027",
     "acc": [
      "The number of visitors is predicted to rise to 160 by 2027.",
      "The number of visitors is predicted to rise to 160 in 2027."
     ],
     "why": "Future: S + is predicted + to + V. Use “rise to” before the final number.",
     "tip": "Do not write “is predicted rise” or “rise 160”.",
     "comma": false
    },
    {
     "n": 18,
     "k": "M",
     "src": "Dynamic 01",
     "chart": "c1",
     "q": "It is forecast that the number of visitors ______ 160 by 2027.",
     "o": [
      "will reach",
      "will reaches",
      "to reach",
      "reached"
     ],
     "a": 0,
     "why": "It is forecast that + S + will + V.",
     "no": {
      "1": "After “will”, use the base verb: reach.",
      "2": "“to reach” needs the other structure: S + is forecast + to reach.",
      "3": "2027 is a prediction, so do not use the past."
     },
     "fix": false
    }
   ]
  },
  {
   "title": "Task 1: Relative clauses and overview",
   "qs": [
    {
     "n": 19,
     "k": "M",
     "src": "Dynamic 02",
     "chart": null,
     "q": "Which phrase is correct?",
     "o": [
      "the amount of students",
      "the amount of paper",
      "the number of money",
      "the percent of students"
     ],
     "a": 1,
     "why": "the amount of + uncountable noun: paper.",
     "no": {
      "0": "Students are countable: the number of students.",
      "2": "Money is uncountable: the amount of money.",
      "3": "the percentage of students"
     },
     "fix": false
    },
    {
     "n": 20,
     "k": "W",
     "src": "Dynamic 01",
     "chart": null,
     "q": "Write ONE word (10 letters).\nTicket sales went up, down, up and down all year. They f _ _ _ _ _ _ _ _ _ between 20 and 60.",
     "acc": [
      "fluctuated"
     ],
     "why": "fluctuate = go up and down many times. Use the past: fluctuated.",
     "tip": "Do not forget -ed for past data.",
     "comma": false
    },
    {
     "n": 21,
     "k": "M",
     "src": "Dynamic 02",
     "chart": "c2",
     "q": "Which sentence is correct?",
     "o": [
      "The percentage of car users fell steadily reached 15% in 2024.",
      "The percentage of car users, that fell steadily, reached 15% in 2024.",
      "The percentage of car users, which it fell steadily, reached 15% in 2024.",
      "The percentage of car users, which fell steadily, reached 15% in 2024."
     ],
     "a": 3,
     "why": "noun phrase + , which + V, … One clause has one main verb.",
     "no": {
      "0": "Double Verb mistake: fell … reached (S V V).",
      "1": "Do not use “that” after a comma. Use “which”.",
      "2": "“which” is already the subject, so delete “it”."
     },
     "fix": false
    },
    {
     "n": 22,
     "k": "M",
     "src": "Dynamic 02",
     "chart": null,
     "q": "Foreign tourists, ______ made up 45% of all visitors, came mainly in summer.",
     "o": [
      "who",
      "which",
      "that",
      "they"
     ],
     "a": 0,
     "why": "Tourists are people, so use who.",
     "no": {
      "1": "“which” is for things.",
      "2": "Do not use “that” after a comma.",
      "3": "“they” makes a second main clause. We need a relative word."
     },
     "fix": false
    },
    {
     "n": 23,
     "k": "S",
     "src": "Dynamic 02",
     "chart": "c2",
     "q": "Correct ONE mistake. Rewrite the whole sentence.\nThe percentage of car users fall from 30% in 2020 to 15% in 2024.",
     "acc": [
      "The percentage of car users fell from 30% in 2020 to 15% in 2024.",
      "The percentage of car users dropped from 30% in 2020 to 15% in 2024.",
      "The percentage of car users decreased from 30% in 2020 to 15% in 2024.",
      "The percentage of car users declined from 30% in 2020 to 15% in 2024."
     ],
     "why": "2020–2024 is in the past, so use the past simple: fall → fell.",
     "tip": "“falled” is not a word.",
     "comma": false
    },
    {
     "n": 24,
     "k": "S",
     "src": "Dynamic 02",
     "chart": "c2",
     "q": "Join the two sentences. Use “, which”.\nThe percentage of bus users rose steadily. It was always the highest.",
     "acc": [
      "The percentage of bus users, which rose steadily, was always the highest.",
      "The percentage of bus users, which was always the highest, rose steadily."
     ],
     "why": "Put “, which + V” right after the noun phrase. Use two commas and delete “It”.",
     "tip": "Do not put “which” after the verb: “rose steadily, which …” is wrong here.",
     "comma": true
    },
    {
     "n": 25,
     "k": "M",
     "src": "Dynamic 02",
     "chart": "c2",
     "q": "Look at Chart 2. Which overview is the best?",
     "o": [
      "Overall, the percentage of bus users rose from 40% to 50%, while the percentage of car users fell from 30% to 15%.",
      "In conclusion, there was an increase in the percentage of bus and bike users, while the opposite was true for car users and walkers.",
      "Overall, there was an increase in the percentage of bus and bike users, while the opposite was true for car users and walkers.",
      "Overall, there was an increase in the percentage of people using all four types of transport."
     ],
     "a": 2,
     "why": "Pattern 2: some groups go up and the others go down. Use “while the opposite was true for …”.",
     "no": {
      "0": "No detailed numbers in the overview.",
      "1": "Start an overview with “Overall”, not “In conclusion”.",
      "3": "Only bus and bike went up. Car and walking went down."
     },
     "fix": false
    },
    {
     "n": 26,
     "k": "M",
     "src": "Dynamic 02",
     "chart": "c3",
     "q": "Look at Chart 3. Complete the overview:\nIn addition, the figure for the Writing Club was ______ the highest over the period.",
     "o": [
      "generally",
      "always",
      "never",
      "remaining"
     ],
     "a": 0,
     "why": "The Speaking line is above the Writing line in 2022, so use generally.",
     "no": {
      "1": "Use “always” only if no other line crosses it.",
      "2": "Writing was the highest in four of the five years.",
      "3": "“remaining” means “the other”: the remaining clubs."
     },
     "fix": false
    },
    {
     "n": 27,
     "k": "S",
     "src": "Dynamic 02",
     "chart": "c3",
     "q": "Look at Chart 3. Write the first sentence of the overview. Use all the words.\nOverall / there / be / an increase / the number of students / all three clubs",
     "acc": [
      "Overall, there was an increase in the number of students in all three clubs."
     ],
     "why": "Pattern 1: all groups have the same trend. Overall, there was an increase in …",
     "tip": "Use “was” for past data, and “in” after “an increase”.",
     "comma": false
    },
    {
     "n": 28,
     "k": "M",
     "src": "Dynamic 02",
     "chart": "c4",
     "q": "Look at Chart 4. Which overview is the best?",
     "o": [
      "Overall, there was an increase in the percentage of electricity from all four sources.",
      "Overall, except the figure for coal, which remained stable, the remaining sources changed considerably.",
      "Overall, the figure for coal was 40% every year, and solar power rose from 10% to 30%.",
      "Overall, there was a decrease in the figure for coal, while the opposite was true for the remaining sources."
     ],
     "a": 1,
     "why": "Pattern 3: one group stays the same and the others change. Use “except …, which remained stable, …”.",
     "no": {
      "0": "Only solar went up.",
      "2": "No detailed numbers in the overview.",
      "3": "Coal did not fall. It stayed at 40%."
     },
     "fix": false
    }
   ]
  },
  {
   "title": "Task 2: Student life",
   "qs": [
    {
     "n": 29,
     "k": "M",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Homework is part of high school students’ life. Some people think that students get too much homework nowadays. Why do you think students get more homework now than before, and what are the possible results of this?\nWhat type of essay is this?",
     "o": [
      "Agree or Disagree",
      "Discuss both views",
      "Cause and Solution",
      "Cause and Effect"
     ],
     "a": 3,
     "why": "“Why …?” asks for causes. “What are the possible results?” asks for effects.",
     "no": {
      "0": "The question does not ask “Do you agree or disagree?”",
      "1": "The question does not ask you to discuss two views.",
      "2": "The question asks for results, not solutions."
     },
     "fix": false
    },
    {
     "n": 30,
     "k": "M",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Topic: exam pressure. Which sentence is the thesis statement?",
     "o": [
      "Exam pressure is a common problem for teenagers today.",
      "There are two main reasons why students feel so worried.",
      "This essay will explain the causes of exam pressure and its effects on students.",
      "In conclusion, exam pressure can damage students’ health."
     ],
     "a": 2,
     "why": "The thesis statement says what the whole essay will do.",
     "no": {
      "0": "This is the background sentence.",
      "1": "This is a topic sentence for Body 1.",
      "3": "This is from the Conclusion."
     },
     "fix": false
    },
    {
     "n": 31,
     "k": "M",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Many students are ______ a lot of pressure from their parents.",
     "o": [
      "under",
      "in",
      "on",
      "with"
     ],
     "a": 0,
     "why": "Learn the phrase: be under pressure.",
     "no": {
      "1": "Not “in pressure”.",
      "2": "Not “on pressure”.",
      "3": "Not “with pressure”."
     },
     "fix": false
    },
    {
     "n": 32,
     "k": "W",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Write ONE word (8 letters).\nLan cannot sleep well at night. She has i _ _ _ _ _ _ _ .",
     "acc": [
      "insomnia"
     ],
     "why": "insomnia = when you cannot sleep well.",
     "tip": "Check the spelling: in-som-ni-a.",
     "comma": false
    },
    {
     "n": 33,
     "k": "S",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Correct ONE mistake. Rewrite the whole sentence.\nMany teenagers feel anxious because of they have too many exams.",
     "acc": [
      "Many teenagers feel anxious because they have too many exams.",
      "Many teenagers feel anxious because of having too many exams.",
      "Many teenagers feel anxious because of too many exams."
     ],
     "why": "because + S + V. because of + noun / V-ing.",
     "tip": "“they have” is S + V, so “because of” is wrong.",
     "comma": false
    },
    {
     "n": 34,
     "k": "S",
     "src": "Cause–Effect",
     "chart": null,
     "q": "Write a full sentence in the present simple. Use “lead to”.\na heavy workload / stress",
     "acc": [
      "A heavy workload leads to stress.",
      "A heavy workload can lead to stress.",
      "A heavy workload may lead to stress."
     ],
     "why": "cause + lead to + effect. “A heavy workload” is singular, so write leads.",
     "tip": "Do not write “is lead to”, and do not forget “to”.",
     "comma": false
    }
   ]
  },
  {
   "title": "Task 2: Tourism",
   "qs": [
    {
     "n": 35,
     "k": "M",
     "src": "Cause–Solution",
     "chart": null,
     "q": "In a Cause–Solution essay, Body 1 gives the causes. What should Body 2 give?",
     "o": [
      "a summary of the whole essay",
      "more causes of the problem",
      "the background of the topic",
      "solutions to those causes"
     ],
     "a": 3,
     "why": "Body 1 = causes. Body 2 = solutions. Each solution should fix one of the causes.",
     "no": {
      "0": "The summary goes in the Conclusion.",
      "1": "All causes go in Body 1.",
      "2": "The background goes in the Introduction."
     },
     "fix": false
    },
    {
     "n": 36,
     "k": "M",
     "src": "Cause–Solution",
     "chart": null,
     "q": "Every summer, an ______ of tourists comes to Hoi An, and the streets are too crowded.",
     "o": [
      "erosion",
      "influx",
      "effect",
      "expectation"
     ],
     "a": 1,
     "why": "an influx of tourists = many tourists arriving at the same time.",
     "no": {
      "0": "erosion = when soil or rock slowly disappears.",
      "2": "effect = a result of something.",
      "3": "expectation = what people hope will happen."
     },
     "fix": false
    },
    {
     "n": 37,
     "k": "W",
     "src": "Cause–Solution",
     "chart": null,
     "q": "Write ONE word (7 letters).\nParks should e _ _ _ _ _ _ strict rules about rubbish. (= make people follow the rules)",
     "acc": [
      "enforce"
     ],
     "why": "enforce rules = make people follow the rules.",
     "tip": "Do not add -s after “should”.",
     "comma": false
    },
    {
     "n": 38,
     "k": "M",
     "src": "Cause–Solution",
     "chart": null,
     "q": "The damage to the beach is ______ rubbish from tourists.",
     "o": [
      "cause by",
      "because",
      "caused by",
      "causes"
     ],
     "a": 2,
     "why": "effect + is caused by + cause.",
     "no": {
      "0": "The passive needs V3: caused.",
      "1": "because + S + V, but “rubbish from tourists” is a noun phrase.",
      "3": "“is causes” has two verbs."
     },
     "fix": false
    },
    {
     "n": 39,
     "k": "W",
     "src": "Cause–Solution",
     "chart": null,
     "q": "Write the correct form of the verb.\nSpecial paths can be ______ (build) to protect the ground.",
     "acc": [
      "built"
     ],
     "why": "can be + V3/ed: can be built.",
     "tip": "Do not write “can be build”.",
     "comma": false
    },
    {
     "n": 40,
     "k": "S",
     "src": "Cause–Solution",
     "chart": null,
     "q": "Write a full sentence. Use “is to”.\none solution / limit / the number of visitors each day",
     "acc": [
      "One solution is to limit the number of visitors each day."
     ],
     "why": "One solution is to + V.",
     "tip": "Do not write “One solution is limit”.",
     "comma": false
    }
   ]
  }
 ]
};
