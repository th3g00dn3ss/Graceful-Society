import template from './upcoming-template.js';
import { embed } from '../util.js';

export default {
    template,
    data: () => ({
        level: null,
    }),
    computed: {
        level() {
            return this.$root.level;
        },
    },
    methods: {
        embed,
    },
};