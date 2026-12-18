type CardProps = {
    children: React.ReactNode;
    className?: string;
}; 

export default function card({ children, className }: CardProps) {
    return (
        <div className={`rounded-xl bg-card p- ${className}`}>
            {children}
        </div>
    );
}