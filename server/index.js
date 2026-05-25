const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const { User, Course, BlogPost, Slider, Registration, Package } = require('./models');

const userRoutes = require('./routes/users');
const courseRoutes = require('./routes/courses');
const blogRoutes = require('./routes/blogs');
const sliderRoutes = require('./routes/sliders');
const registrationRoutes = require('./routes/registrations');
const packageRoutes = require('./routes/packages');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server Running');
});

app.use('/api/users', userRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/sliders', sliderRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/packages', packageRoutes);

const startServer = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    app.listen(5000, () => {
      console.log('Server running on port 5000');
    });
  } catch (error) {
    console.error('Unable to connect to database:', error);
    process.exit(1);
  }
};

startServer();
