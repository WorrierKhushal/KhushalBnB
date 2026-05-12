/**
 * MIGRATION SCRIPT: Add Digital Nomad & AI Truth Score fields to existing listings
 * Run this script ONCE to update your MongoDB Atlas database
 * Usage: node init/migrateListings.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Listing = require('../models/listing.js');

// Connect to Database
const dbUrl = process.env.ATLAS_DB_URL;

async function main() {
    await mongoose.connect(dbUrl);
    console.log('✅ Connected to Database for Migration');
}

main()
    .then(async () => {
        try {
            // Update ALL existing listings with default values for new fields
            const result = await Listing.updateMany(
                {}, // Match ALL documents
                {
                    $set: {
                        workspaceType: "None",
                        aiVerified: false,
                        // Set internetSpeed to null for now (hosts will update later)
                    }
                }
            );

            console.log(`✅ Migration Complete!`);
            console.log(`   - Updated ${result.modifiedCount} listings`);
            console.log(`   - Workspace Type set to "None" for all existing listings`);
            console.log(`   - AI Verified status set to false`);
            console.log(`\n💡 Next steps: Hosts can now update their listings with work-friendly amenities!`);
            
        } catch (error) {
            console.error('❌ Migration Failed:', error);
        } finally {
            await mongoose.connection.close();
            console.log('🔌 Database connection closed');
            process.exit(0);
        }
    })
    .catch(err => {
        console.error('❌ Database Connection Error:', err);
        process.exit(1);
    });
