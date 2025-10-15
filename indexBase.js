//Function creates the resulted array after passing the first array through the base
//This way of indexing bypasses the need of sending the base to the other person before he cand finish indexing his

function indexThroughBase(basis, code)
{
    const ResultedIndexation = []

    for(let i = 0; i < basis.length; i++)
    {   
        //rectiliniar base contains 00 and 01 
        //diagonal base contains 10 and 11

        ResultedIndexation[i] = `${basis[i]}${code[i]}`;
    }

    return ResultedIndexation;
}