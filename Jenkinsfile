pipeline{
    agent any
    tools{
        nodejs 'NodeJS-24'
    }

    stages{
            stage('Environment Check') {
                steps{
                    sh '''
                    whoami
                    pwd
                    ls -la
                    node -v
                    npm -v
                    NODE_VERSION=$(node -v | cut -d '.' -f1 | tr -d 'v')

                    if [ "$NODE_VERSION" != "24" ]; then
                        echo "Incorrect Node version"
                        exit 1
                    fi
                    '''
                 }
            }

             stage('Install Dependencies'){
                steps { 
                     echo 'Installing Dependencies'
                     sh 'npm ci'
             }
            }
            stage('Test'){
                steps {
                echo 'Testing'
                sh 'npm test'
            }
             }
            stage('Build'){
                 steps {
                 echo 'Building'
                 sh 'npm run build'
             }
           }
            stage('Verify Build'){
              steps{
                  echo 'Verifying Build'
                sh '''
             if [ -f "dist/index.html" ]; then
                echo "File Exists"
             else 
                echo "Build Unsuccessful"
                exit 1
            fi


            '''
         }
      }

    
      
    
}
}