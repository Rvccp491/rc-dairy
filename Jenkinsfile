pipeline {

    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Project') {
            steps {
                sh 'pwd'
                sh 'ls -la'
                sh 'docker --version'
                sh 'docker compose version'
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Stop Existing Containers') {
            steps {
                sh '''
                    docker rm -f rc-dairy-frontend || true
                    docker rm -f rc-dairy-backend || true
                    docker rm -f rc-dairy-postgres || true
                '''
            }
        }

        stage('Deploy Application') {
            steps {
                sh 'docker compose up -d'
            }
        }

        stage('Wait for Services') {
            steps {
                sh 'sleep 15'
            }
        }

        stage('Verify Deployment') {
            steps {
                sh 'docker compose ps'
                sh 'docker ps'
            }
        }
    }

    post {

        success {
            echo 'RC Dairy Farm deployment successful!'
        }

        failure {
            echo 'RC Dairy Farm deployment failed!'
        }
    }
}
