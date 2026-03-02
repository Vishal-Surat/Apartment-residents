const Admin = require('./src/models/Admin');
const { sequelize } = require('./src/config/db');

const seedAdmin = async () => {
    try {
        await sequelize.sync();

        const adminExists = await Admin.findOne({ where: { email: 'admin@example.com' } });

        if (!adminExists) {
            await Admin.create({
                username: 'admin',
                email: 'admin@example.com',
                password: 'admin123',
                role: 'admin'
            });
            console.log('Admin user seeded successfully. Use admin@example.com / admin123');
        } else {
            console.log('Admin user already exists.');
        }
    } catch (error) {
        console.error('Error seeding admin:', error);
    } finally {
        process.exit();
    }
};

seedAdmin();
