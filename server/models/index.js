const User = require('./User');
const Course = require('./Course');
const BlogPost = require('./BlogPost');
const Slider = require('./Slider');
const Registration = require('./Registration');
const Package = require('./Package');

User.hasMany(Course, { foreignKey: 'expertId', as: 'courses' });
Course.belongsTo(User, { foreignKey: 'expertId', as: 'expert' });

Course.belongsTo(Package, { foreignKey: 'packageId', as: 'package' });
Package.hasMany(Course, { foreignKey: 'packageId', as: 'courses' });

Registration.belongsTo(User, { foreignKey: 'userId', as: 'student' });
User.hasMany(Registration, { foreignKey: 'userId', as: 'registrations' });

Registration.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });
Course.hasMany(Registration, { foreignKey: 'courseId', as: 'registrations' });

module.exports = {
  User,
  Course,
  BlogPost,
  Slider,
  Registration,
  Package,
};
