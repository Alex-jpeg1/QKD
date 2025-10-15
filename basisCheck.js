    function keyCreation(basisSender, basisCurrent, unpreparedKey)
    {
        let key = 0;
        for(let i = 0; i < basisCurrent.length; i++)
        {
            if(basisCurrent[ i ] == basisSender[ i ])
            {
                key *= 10;
                key += MyAtoi(unpreparedKey[i]);
            }
        }
    }

    function powLog(n, p)
    {
        let res = 1;
        
        while(p > 0)
        {
            if(p % 2 == 1)
            {
                res *= n;
            }

            n *= n;
            p = Math.floor(p / 2); 

        }
        return res;
    }

    function MyAtoi(str)
    {
        const number = 0;
        const curr = 0;

        for(let i = str.length - 1; i >= 0; i--)
        {
            number += powLog( str[ i ] - '0', curr); 
        }

        return number;
    }