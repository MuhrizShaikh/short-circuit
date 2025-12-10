// Solve the below code of expressions using short circuit?
// Let a = 5
// 1. let exp1 = ((4 + 5) &amp;&amp; &quot;abc&quot; || false + &quot;test&quot;) * (a-- || --a) || (false &amp;&amp; (++a + 1)) * &quot;end&quot;;


// ans1  = false
// 2. let exp2 = 10 * (&quot;foo&quot; &amp;&amp; 5 + (++a) || &quot;bar&quot;) &amp;&amp; (false + &quot;test&quot;) || 0 &amp;&amp; true;
// ans2  = "falsetest"

// 3. let exp3 = 3 + (a-- || &quot;start&quot;) * 4 &amp;&amp; (--a + &quot;value&quot;) * (1 + 2) + &quot;result&quot;;
// ans3  = "NaNresult"

// 4. let exp4 = &quot;hello&quot; * (++a + true) || (2 + 3 * &quot;abc&quot;) * (0 + 1) + &quot;xyz&quot; &amp;&amp; 0;
// ans4  = 0

// 5. let exp5 = (true || (0 + 1) * &quot;test&quot; &amp;&amp; 4) || (false &amp;&amp; 3 + &quot;value&quot;) * a-- + 2;
// ans5  = true

// 6. let exp6 = ++a + &quot;abc&quot; &amp;&amp; (4 * 2) + 3 || (0 + 1) &amp;&amp; (3 * &quot;hello&quot;) || a--;
// ans6  = 11

// 7. let exp7 = (&quot;foo&quot; + 5) * (++a + true) || 2 * 3 + (true + 2) || &quot;result&quot;;
// ans7  = 9

// 8. let exp8 = (0 + 1) &amp;&amp; (true + 0) || (false + &quot;test&quot;) * 4 &amp;&amp; 3 + 2 || &quot;value&quot;;
// ans8  = 1

// 9. let exp9 = 3 * &quot;abc&quot; + (true + 1) || (++a + &quot;test&quot;) &amp;&amp; (3 + &quot;result&quot;) || null;
// ans9  = "3result"

// 10. let exp10 = (++a + false) &amp;&amp; &quot;start&quot; || 0 + 1 &amp;&amp; &quot;value&quot; || 5 * &quot;end&quot; &amp;&amp; a++;
// ans10 = "start"

// 11. let exp11 = (false &amp;&amp; &quot;hello&quot;) + (a++ || 3 + &quot;test&quot;) * 4 || 5 * &quot;abc&quot; &amp;&amp; 0;
// ans11 = 20


// 12. let exp12 = &quot;hello&quot; * (true + 0) + 2 || (false + 1) * 3 &amp;&amp; &quot;result&quot; || 4 + &quot;test&quot;;
// ans12 = "result"

// 13. let exp13 = 5 * (a++ || false) + 2 &amp;&amp; (false + &quot;test&quot;) || 3 * &quot;end&quot; &amp;&amp; 4;
// ans13 = "falsetest"

// 14. let exp14 = (false + &quot;abc&quot;) * 2 || (--a + 1) * &quot;start&quot; + 3 &amp;&amp; 4 || &quot;end&quot;;
// ans14 = 4

// 15. let exp15 = (0 + &quot;foo&quot;) * 3 + (true &amp;&amp; &quot;result&quot;) || &quot;start&quot; + (++a + 1) * 4;
// ans15 = "NaNresult"

// 16. let exp16 = 2 * &quot;end&quot; || (false &amp;&amp; true) || &quot;start&quot; + (--a + 2) * 5 &amp;&amp; null;
// ans16 = null

// 17. let exp17 = 3 + 2 * (&quot;test&quot; + a--) &amp;&amp; (false + 3) * 5 || 0 + &quot;value&quot; &amp;&amp; 4;
// ans17 = 4

// 18. let exp18 = &quot;start&quot; &amp;&amp; (false || 2 * &quot;end&quot;) || (++a + 1) * 3 + &quot;result&quot; &amp;&amp; 0;
// ans18 = 0

// 19. let exp19 = ((5 + 1) &amp;&amp; &quot;foo&quot;) || (++a + 2) * (false + 3) + &quot;test&quot; &amp;&amp; 7;
// ans19 = "foo"

// 20. let exp20 = 2 * 3 + &quot;hello&quot; &amp;&amp; (false + ++a) * &quot;result&quot; || &quot;end&quot; + 5 || 0;
// ans20 = "end5"


// 21. let exp21 = 5 * (true + ++a) &amp;&amp; (&quot;test&quot; + false) || 7 * (true + 2) + &quot;value&quot;;
// ans21 = "testfalse"

// 22. let exp22 = &quot;foo&quot; + 4 &amp;&amp; (++a + 1) * &quot;start&quot; || 5 + 6 * (false + true) &amp;&amp; &quot;test&quot;;
// ans22 = "test"

// 23. let exp23 = (false &amp;&amp; 2) || (a++ + 1) * &quot;end&quot; &amp;&amp; &quot;start&quot; || 4 * 5 &amp;&amp; &quot;result&quot;;
// ans23 = "result"


// 24. let exp24 = 3 + 2 * &quot;test&quot; || (false + a--) * &quot;hello&quot; &amp;&amp; &quot;world&quot; + 1 || 2;
// ans24 = 2


// 25. let exp25 = (3 + 4) * (false || a--) &amp;&amp; 5 || &quot;start&quot; + 1 + &quot;test&quot; &amp;&amp; 0;
// ans25 = 5

// 26. let exp26 = &quot;hello&quot; &amp;&amp; 3 * 2 + (a++ + 1) || (false + true) * &quot;result&quot; + &quot;end&quot;;
// ans26 = 12


// 27. let exp27 = 3 * &quot;test&quot; + (true + 2) &amp;&amp; (false || &quot;value&quot;) || &quot;start&quot; + a++;
// ans27 = "start5"
// 28. let exp28 = (false + 1) * &quot;hello&quot; || 3 + (a-- &amp;&amp; 5) * &quot;result&quot; || &quot;world&quot;;
// ans28 = "world"
// 29. let exp29 = &quot;start&quot; + 2 * (true || 1) &amp;&amp; (false || &quot;value&quot;) * 5 + &quot;result&quot;;
// ans29 = "NaNresult"
// 30. let exp30 = (true + 3) * &quot;test&quot; || 1 * 5 &amp;&amp; (false + &quot;value&quot;) + &quot;end&quot; || a--;

// ans =falsevalueend



// let exp31 = 3 + &quot;end&quot; || 2 * &quot;test&quot; &amp;&amp; (++a + true) || &quot;start&quot; + 1;s

// ans31 = 3end"



// ans32 = 3
// ans33 = end5
// ans34 = hello20
// ans35 =falseend


// ans36 =8

// ans37 =2test

// ans38 =2end

// ans39 =2
// ans40 =nan
// ans41 =hello
ans42 =nan
ans43 =start5
ans44 =value 1
ans45 =20
ans46= test

ans47=zeroresult 

// ans48=nan 
// ans49= 6result

ans50= 
ans51= 42
ans52= nan

// ans53=startend 
// ans54= 4
// ans55= startNan
// ans56= 24test

ans57= value
ans58= 2 end3
ans59= 5
ans60= NAn
ans61= 36
ans62= NaN
ans63= valueNan
ans64= 5end
ans65= NaN
ans66= startNan
ans67= 
ans68= 12result
ans69= Nan
ans70= 3
ans71= test16
ans72= Nan
ans73= Naastart
ans74= 
ans75= NaN5start



