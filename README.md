PS C:\Users\user\Desktop> node grade.js
comment: Excellent!
Score: 100
Grade: A
Result: passed
PS C:\Users\user\Desktop> node grade.js
comment: Excellent!
Score: 91
Grade: A
Result: passed
PS C:\Users\user\Desktop> node grade.js
comment: You passed!
Score: 51
Grade: E
Result: passed
PS C:\Users\user\Desktop> node grade.js
comment: You failed!
Score: 50
Grade: F
Result: not passed
PS C:\Users\user\Desktop> node grade.js
comment: You failed!
Score: 0
Grade: F
Result: not passed
PS C:\Users\user\Desktop> 

| Score | Expected Grade | Actual Output |
|-------|----------------|---------------|
| 0     | F              | F             |
| 50    | F              | F             |
| 51    | E              | E             |
| 91    | A              | A             |
| 100   | A              | A             |
