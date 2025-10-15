function randomArrayGenerator(length = 50)
{
    const array = [];

    for(let i = 0; i < length; i++)
    {
        array[ i ] = ( Math.random() < 0.5 ? 0 : 1);
    }
    return array;
}

module.exports =  {
    randomArrayGenerator : randomArrayGenerator,
}