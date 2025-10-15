const formatarData = (dateInput) => {
    const date = new Date(dateInput);

    if (isNaN(date.getTime())) {
        return '';
    }

    const options = {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    };

    let dataFormatada = new Intl.DateTimeFormat('pt-BR', options).format(date);
    dataFormatada = dataFormatada.replace(' de ', ' ').replace('.', ''); 

    return `${dataFormatada} da FANATION`;
};

export default formatarData;