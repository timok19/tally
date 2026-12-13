const { View } = require('react-native');

const animation = { duration: () => animation, withCallback: () => animation };

module.exports = {
  __esModule: true,
  default: { View },
  Easing: { elastic: () => (progress) => progress },
  FadeIn: animation,
  Keyframe: function Keyframe() {
    return animation;
  },
};
