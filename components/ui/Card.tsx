type CardProps = {
    children: React.ReactNode;
    className?: string;
}; 

export default function Card({ children, className }: CardProps) {
    return (
        <div className={`rounded-xl bg-card p-4 ${className}`}>
            {children}
        </div>
    );
}