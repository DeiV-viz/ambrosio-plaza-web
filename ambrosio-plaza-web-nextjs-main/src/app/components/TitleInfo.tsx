interface TitleInfoProps {
    title: string;
}

const TitleInfo: React.FC<TitleInfoProps> = ({ title }) => {
    return (
        <div>
            <h2 className="text-2xl font-bold text-white text-center mb-4">{title}</h2>
        </div>
    );
}

export default TitleInfo;