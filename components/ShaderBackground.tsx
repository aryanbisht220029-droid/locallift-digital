export default function ShaderBackground() {
    return (
        <div
            className="fixed inset-0 -z-10 w-full h-full bg-black"
            style={{
                backgroundImage: 'url(/grain-texture.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
            }}
        />
    );
}
